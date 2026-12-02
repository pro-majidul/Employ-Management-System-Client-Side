/* eslint-disable react/prop-types */
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { FiAlertCircle, FiCheck, FiCopy, FiFileText } from 'react-icons/fi';
import useAuth from '../../../../hooks/UseAuth';
import useSecureAxios from '../../../../hooks/useSecureAxios';
import DashHeader from '../../../../component/ui/DashHeader';
import DataTable, { Pagination } from '../../../../component/ui/DataTable';
import EmptyState from '../../../../component/ui/EmptyState';
import Badge from '../../../../component/ui/Badge';
import { formatCurrency } from '../../../../component/ui/format';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Transaction ID with a copy button */
const TransactionId = ({ id }) => {
    const [copied, setCopied] = useState(false);
    if (!id) return <span className="text-ink-400">—</span>;
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(id);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            toast.error('Couldn’t copy. Select the ID and copy it manually.');
        }
    };
    return (
        <span className="inline-flex max-w-full items-center gap-1.5">
            <span className="truncate text-ink-500 dark:text-ink-300" title={id}>{id}</span>
            <button
                type="button"
                onClick={copy}
                aria-label={copied ? 'Copied' : 'Copy transaction ID'}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-400 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-ink-800 dark:hover:text-brand-200"
            >
                {copied ? <FiCheck className="h-3.5 w-3.5 text-success-600" /> : <FiCopy className="h-3.5 w-3.5" />}
            </button>
        </span>
    );
};

const PaymentHistory = () => {
    const { user } = useAuth();
    const secureAxios = useSecureAxios();
    const [page, setPage] = useState(1); // Current page (1-based, as the API expects)

    const { data: historyData = {}, isLoading, isError, isFetching } = useQuery({
        queryKey: ['history', user?.email, page],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await secureAxios.get(`/payment-history/${user?.email}?page=${page}&limit=5`);
            return res.data;
        },
    });
    const totalPages = historyData?.pagination?.pages || 1;

    // Newest month first
    const payments = [...(historyData?.result || [])].sort((a, b) =>
        (parseInt(b.year) - parseInt(a.year)) ||
        (MONTHS.indexOf(b.month) - MONTHS.indexOf(a.month)) ||
        String(b._id).localeCompare(String(a._id)));

    const paidOn = (p) => p?.data?.date ? new Date(p.data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

    const columns = [
        { id: 'month', header: 'Month', cell: p => <span className="font-medium text-ink-800 dark:text-white">{p.month} {p.year}</span> },
        { id: 'amount', header: 'Amount', align: 'right', cell: p => <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(p.salary)}</span> },
        { id: 'paid', header: 'Paid on', cell: p => <span className="num">{paidOn(p)}</span> },
        { id: 'status', header: 'Status', cell: () => <Badge tone="success">Paid</Badge> },
        { id: 'tx', header: 'Transaction ID', className: 'max-w-[16rem]', cell: p => <TransactionId id={p?.data?.transaction} /> },
    ];

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || Payment History</title>
            </Helmet>

            <DashHeader
                title="Payment history"
                description="Every salary payment made to you, newest first. Use the transaction ID if you need to check a payment with your bank."
            />

            {isError ? (
                <EmptyState
                    icon={FiAlertCircle}
                    tone="danger"
                    title="Payments couldn’t be loaded"
                    description="The server didn’t respond. Refresh the page to try again."
                />
            ) : (
                <div className="space-y-4">
                    <DataTable
                        caption="Your salary payments"
                        columns={columns}
                        data={payments}
                        getRowId={p => p._id}
                        loading={isLoading}
                        empty={<EmptyState icon={FiFileText} title="No payments yet" description="Payments appear here after an admin pays a salary request for you." />}
                        mobileCard={p => (
                            <div>
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-ink-800 dark:text-white">{p.month} {p.year}</p>
                                        <p className="num mt-0.5 text-sm text-ink-400">Paid on {paidOn(p)}</p>
                                    </div>
                                    <p className="num font-display text-lg font-bold text-ink-800 dark:text-white">{formatCurrency(p.salary)}</p>
                                </div>
                                <div className="mt-3 border-t border-line pt-3 text-sm dark:border-line-dark">
                                    <TransactionId id={p?.data?.transaction} />
                                </div>
                            </div>
                        )}
                    />
                    {totalPages > 1 && (
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            disabled={isFetching}
                            onPrev={() => setPage((prev) => Math.max(prev - 1, 1))}
                            onNext={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default PaymentHistory;
