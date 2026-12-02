import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { FiAlertCircle, FiCreditCard } from 'react-icons/fi';
import useSecureAxios from '../../../../hooks/useSecureAxios';
import CheckOutForm from './CheckOutForm';
import DashHeader from '../../../../component/ui/DashHeader';
import DataTable, { Pagination } from '../../../../component/ui/DataTable';
import Modal from '../../../../component/ui/Modal';
import Button from '../../../../component/ui/Button';
import Badge from '../../../../component/ui/Badge';
import EmptyState from '../../../../component/ui/EmptyState';
import { formatCurrency } from '../../../../component/ui/format';

const stripePromise = loadStripe(import.meta.env.VITE_Publisher_key)

const isPaid = (row) => !!row?.data?.transaction;
const paidOn = (row) => row?.data?.date
    ? new Date(row.data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—';

const PayRole = () => {
    const SecureAxios = useSecureAxios();
    const [pageIndex, setPageIndex] = useState(0); // Current page index (0-based, as the API expects)
    const pageSize = 10; // Items per page
    const [modalOpen, setIsModalOpen] = useState(false)
    const [paymentInfo, setPaymentInfo] = useState({})
    const [processing, setProcessing] = useState(false) // true while Stripe is charging

    // Fetch payment requests with pagination
    const { data: paymentData = { data: [], totalPages: 1 }, refetch, isLoading, isError, isFetching } = useQuery({
        queryKey: ['payrole', pageIndex, pageSize],
        queryFn: async () => {
            const res = await SecureAxios.get('/payrole', {
                params: { page: pageIndex, limit: pageSize },
            });
            return res.data;
        },
        placeholderData: keepPreviousData, // keep the current page visible while the next loads
    });

    const handlePay = (row) => {
        setPaymentInfo(row)
        setIsModalOpen(true);
        refetch()
    };

    const rows = paymentData.data || [];
    const pending = rows.filter(r => !isPaid(r)).length;

    const payCell = (row) => isPaid(row)
        ? <Badge tone="success">Paid</Badge>
        : <Button size="sm" onClick={() => handlePay(row)}><FiCreditCard className="h-4 w-4" aria-hidden="true" /> Pay</Button>;

    const columns = [
        { id: 'name', header: 'Employee', cell: r => <span className="font-medium text-ink-800 dark:text-white">{r.name}</span> },
        { id: 'month', header: 'Month', cell: r => `${r.month} ${r.year}` },
        { id: 'salary', header: 'Salary', align: 'right', cell: r => <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(r.salary)}</span> },
        { id: 'date', header: 'Paid on', cell: r => <span className="num">{paidOn(r)}</span> },
        { id: 'pay', header: 'Status', align: 'right', cell: payCell },
    ];

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || Payroll</title>
            </Helmet>

            <DashHeader
                title="Payroll"
                description="Salary requests sent by HR. Pay each one by card through Stripe; the employee sees it in their payment history."
                actions={!isLoading && !isError && pending > 0 && (
                    <Badge tone="amber">{pending} waiting on this page</Badge>
                )}
            />

            {isError ? (
                <EmptyState icon={FiAlertCircle} tone="danger" title="Payment requests couldn’t be loaded" description="The server didn’t respond. Refresh the page to try again." />
            ) : (
                <div className="space-y-4">
                    <DataTable
                        caption="Payment requests"
                        columns={columns}
                        data={rows}
                        getRowId={r => r._id}
                        loading={isLoading}
                        empty={<EmptyState icon={FiCreditCard} title="No payment requests" description="Requests appear here when HR asks for an employee’s salary to be paid." />}
                        mobileCard={r => (
                            <div className="flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-ink-800 dark:text-white">{r.name}</p>
                                    <p className="text-sm text-ink-400">{r.month} {r.year}</p>
                                    <p className="num mt-1 font-display text-lg font-bold text-ink-800 dark:text-white">{formatCurrency(r.salary)}</p>
                                </div>
                                {payCell(r)}
                            </div>
                        )}
                    />
                    {(paymentData.totalPages || 1) > 1 && (
                        <Pagination
                            page={pageIndex + 1}
                            totalPages={paymentData.totalPages}
                            disabled={isFetching}
                            onPrev={() => setPageIndex((old) => Math.max(0, old - 1))}
                            onNext={() => setPageIndex((old) => old + 1)}
                        />
                    )}
                </div>
            )}

            {/* Payment */}
            <Modal
                open={modalOpen}
                onClose={() => { if (!processing) setIsModalOpen(false) }}
                title="Pay salary"
                description="The card is charged through Stripe. Card details are never stored by the app."
            >
                <div className="space-y-5">
                    <dl className="divide-y divide-line rounded-xl bg-ink-50 px-4 text-sm dark:divide-line-dark dark:bg-ink-800">
                        <div className="flex justify-between gap-4 py-2.5">
                            <dt className="text-ink-500 dark:text-ink-300">Employee</dt>
                            <dd className="font-medium text-ink-800 dark:text-white">{paymentInfo.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4 py-2.5">
                            <dt className="text-ink-500 dark:text-ink-300">Month</dt>
                            <dd className="font-medium text-ink-800 dark:text-white">{paymentInfo.month} {paymentInfo.year}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-2.5">
                            <dt className="text-ink-500 dark:text-ink-300">Amount</dt>
                            <dd className="num font-display text-xl font-bold text-ink-800 dark:text-white">{formatCurrency(paymentInfo.salary)}</dd>
                        </div>
                    </dl>
                    {modalOpen && (
                        <Elements stripe={stripePromise}>
                            <CheckOutForm
                                refetch={refetch}
                                setIsModalOpen={setIsModalOpen}
                                paymentInfo={paymentInfo}
                                onProcessingChange={setProcessing}
                            />
                        </Elements>
                    )}
                </div>
            </Modal>
        </div>
    );
};

export default PayRole;
