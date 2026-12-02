/* eslint-disable react/prop-types */
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FiAlertCircle, FiArrowLeft, FiBarChart2, FiCreditCard, FiDollarSign, FiTrendingUp } from "react-icons/fi";
import useSecureAxios from "../../../../hooks/useSecureAxios";
import useAuth from "../../../../hooks/UseAuth";
import Avatar from "../../../../component/ui/Avatar";
import StatTile from "../../../../component/ui/StatTile";
import EmptyState from "../../../../component/ui/EmptyState";
import { Reveal, Stagger, StaggerItem } from "../../../../component/ui/Motion";
import { formatCurrency } from "../../../../component/ui/format";

/** Tooltip styled like the rest of the dashboard */
const ChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-line bg-white px-3 py-2 shadow-pop dark:border-line-dark dark:bg-ink-800">
            <p className="text-xs text-ink-400">{label}</p>
            <p className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(payload[0].value)}</p>
        </div>
    );
};

const EmployeDetails = () => {
    const { email } = useParams();
    const axiosSecure = useSecureAxios();
    const { darkMode } = useAuth();

    // Fetching employee data from backend
    const { data: info = {}, isLoading, isError } = useQuery({
        queryKey: ["user-info", email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/details/${email}`);
            return res.data;
        },
    });

    // Prepare data for the bar chart
    const chartData = info.months?.map((month, index) => ({
        monthYear: `${month.slice(0, 3)} ${String(info.years?.[index] ?? '').slice(2, 4)}`,
        salary: Number(info.salaries?.[index]) || 0,
    })) || [];

    const total = chartData.reduce((s, d) => s + d.salary, 0);
    const latest = chartData[chartData.length - 1];

    const axisColor = darkMode ? '#9CA6BC' : '#6B7690';
    const gridColor = darkMode ? '#26314B' : '#E2E5EB';

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || Employee Details</title>
            </Helmet>

            <Link to="/dashboard/employee-list" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-800 dark:text-ink-300 dark:hover:text-white">
                <FiArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
                Employee list
            </Link>

            {isError ? (
                <EmptyState icon={FiAlertCircle} tone="danger" title="This employee couldn’t be loaded" description="The server didn’t respond. Go back to the employee list and try again." />
            ) : (
                <>
                    {/* Profile */}
                    <Stagger onMount className="flex items-center gap-5">
                        <StaggerItem>
                            {isLoading ? (
                                <div className="h-20 w-20 animate-pulse rounded-full bg-ink-100 dark:bg-ink-800" />
                            ) : (
                                <Avatar src={info.image} name={info.name} alt={info.name} className="h-20 w-20 text-xl ring-4 ring-white dark:ring-ink-900" />
                            )}
                        </StaggerItem>
                        <div className="min-w-0">
                            <StaggerItem as="h1" className="truncate text-2xl font-bold md:text-3xl">{info.name || (isLoading ? 'Loading…' : email)}</StaggerItem>
                            <StaggerItem as="p" className="mt-1 text-ink-500 dark:text-ink-300">{info.designation}</StaggerItem>
                        </div>
                    </Stagger>

                    <Stagger className="grid gap-4 sm:grid-cols-3">
                        <StaggerItem><StatTile icon={FiDollarSign} tone="success" label="Total paid" value={formatCurrency(total)} hint="All recorded payments" loading={isLoading} /></StaggerItem>
                        <StaggerItem><StatTile icon={FiCreditCard} label="Payments" value={chartData.length} hint="Months paid" loading={isLoading} /></StaggerItem>
                        <StaggerItem><StatTile icon={FiTrendingUp} tone="neutral" label="Latest payment" value={latest ? formatCurrency(latest.salary) : '—'} hint={latest ? latest.monthYear : 'No payments yet'} loading={isLoading} /></StaggerItem>
                    </Stagger>

                    {/* Salary chart */}
                    <Reveal className="rounded-2xl border border-line bg-white p-5 dark:border-line-dark dark:bg-ink-900 sm:p-6">
                        <h2 className="font-sans text-base font-semibold">Salary by month</h2>
                        <p className="mt-1 text-sm text-ink-400">Each bar is one paid month.</p>
                        {!isLoading && chartData.length === 0 ? (
                            <div className="mt-6">
                                <EmptyState icon={FiBarChart2} title="No payments yet" description="The chart fills in once this employee’s salary has been paid." />
                            </div>
                        ) : (
                            <div className="mt-6 h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                                        <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="4 4" />
                                        <XAxis dataKey="monthYear" tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} width={64} tickFormatter={(v) => formatCurrency(v)} />
                                        <Tooltip content={<ChartTooltip />} cursor={{ fill: darkMode ? 'rgba(100,116,218,0.12)' : 'rgba(52,69,196,0.06)' }} />
                                        <Bar dataKey="salary" fill={darkMode ? '#6474DA' : '#3445C4'} radius={[6, 6, 0, 0]} maxBarSize={48} activeBar={{ fill: darkMode ? '#929EE8' : '#2A38A0' }} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </Reveal>
                </>
            )}
        </div>
    );
};

export default EmployeDetails;
