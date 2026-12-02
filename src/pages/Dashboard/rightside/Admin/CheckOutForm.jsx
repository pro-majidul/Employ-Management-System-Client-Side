/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';
import { FiAlertCircle, FiLock } from 'react-icons/fi';
import useSecureAxios from '../../../../hooks/useSecureAxios';
import useAuth from '../../../../hooks/UseAuth';
import Button from '../../../../component/ui/Button';
import { formatCurrency } from '../../../../component/ui/format';
import './from.css'

const CheckOutForm = ({ paymentInfo, refetch, setIsModalOpen, onProcessingChange = () => {} }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useSecureAxios()
    const [clientSecret, setClientSecret] = useState('')
    const [errors, setErrors] = useState('')
    const [processing, setProcessing] = useState(false)
    const { user, darkMode } = useAuth()

    // Tell the parent so the dialog can't be closed mid-payment
    useEffect(() => { onProcessingChange(processing) }, [processing, onProcessingChange])

    useEffect(() => {
        // No point asking the server for a payment if Stripe isn't configured
        if (paymentInfo.salary > 0 && import.meta.env.VITE_Publisher_key) {
            axiosSecure.post('/create-payment-intent', { price: paymentInfo.salary })
                .then(res => setClientSecret(res?.data?.ClientSecret))
                .catch(() => setErrors('The payment couldn’t be prepared. Close this window and try again.'))
        }
    }, [paymentInfo.salary, axiosSecure])

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!stripe || !elements) return;

        const card = elements.getElement(CardElement);
        if (card == null) return;

        setErrors('')
        setProcessing(true)
        let charged = false // true once Stripe has taken the payment
        const notRecorded = 'The card was charged, but the payment wasn’t recorded. Don’t pay again; refresh the page and check this request.'
        try {
            const { error } = await stripe.createPaymentMethod({ type: 'card', card });
            if (error) {
                setErrors(error.message)
                return;
            }

            const { paymentIntent, error: paymentError } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: card,
                    billing_details: {
                        name: user?.displayName || 'anonymous',
                        email: user?.email || 'anonymous'
                    }
                }
            })

            if (paymentError) {
                setErrors(paymentError.message || 'The card was declined. Try another card.')
                return;
            }

            if (paymentIntent.status === 'succeeded') {
                charged = true
                // Save the payment against the request
                const paymentdata = {
                    transaction: paymentIntent?.id,
                    date: new Date(),
                    id: paymentInfo._id,
                    salary: paymentInfo.salary,
                    isPayment: true,
                }
                const res = await axiosSecure.patch('/payrole', paymentdata);
                if (res.data.modifiedCount > 0) {
                    refetch()
                    setProcessing(false)
                    setIsModalOpen(false)
                    toast.success(`Paid ${formatCurrency(paymentInfo.salary)} to ${paymentInfo.name}`)
                } else {
                    setErrors(notRecorded)
                }
            }
        } catch {
            setErrors(charged ? notRecorded : 'The payment didn’t go through. Check your connection and try again.')
        } finally {
            setProcessing(false)
        }
    }

    // Without a publishable key Stripe can't load, so say so instead of showing a dead form
    if (!import.meta.env.VITE_Publisher_key) {
        return (
            <div>
                <p role="alert" className="flex items-start gap-2 rounded-xl bg-danger-50 px-4 py-3 text-sm text-danger-700 dark:bg-red-900/30 dark:text-red-300">
                    <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    Card payments aren’t set up for this site yet, so this salary can’t be paid here. Ask your site administrator to add the Stripe key.
                </p>
                <div className="-mx-6 mt-6 flex justify-end border-t border-line px-6 py-4 dark:border-line-dark">
                    <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Close</Button>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Card details</label>
            <CardElement
                options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif',
                            color: darkMode ? '#E6EAF2' : '#17213A',
                            iconColor: darkMode ? '#9CA6BC' : '#6B7690',
                            '::placeholder': { color: darkMode ? '#6B7690' : '#9CA6BC' },
                        },
                        invalid: { color: darkMode ? '#FCA5A5' : '#C23B36', iconColor: darkMode ? '#FCA5A5' : '#C23B36' },
                    },
                }}
            />

            {errors ? (
                <p role="alert" className="mt-2 flex items-start gap-2 text-sm text-danger-600 dark:text-red-300">
                    <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {errors}
                </p>
            ) : (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-400">
                    <FiLock className="h-3.5 w-3.5" aria-hidden="true" /> Secured by Stripe
                </p>
            )}

            <div className="-mx-6 mt-6 flex flex-col-reverse gap-3 border-t border-line px-6 py-4 dark:border-line-dark sm:flex-row sm:justify-end">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)} disabled={processing}>Cancel</Button>
                <Button type="submit" loading={processing} disabled={!stripe || !clientSecret}>
                    {clientSecret ? `Pay ${formatCurrency(paymentInfo.salary)}` : 'Preparing payment…'}
                </Button>
            </div>
        </form>
    );
};

export default CheckOutForm;
