import { useContext, useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { FiAlertCircle, FiBarChart2, FiClipboard, FiClock, FiUsers } from "react-icons/fi";
import useSecureAxios from "../../../../hooks/useSecureAxios";
import { taskContext } from "../../Dashboard";
import DashHeader from "../../../../component/ui/DashHeader";
import DataTable from "../../../../component/ui/DataTable";
import StatTile from "../../../../component/ui/StatTile";
import EmptyState from "../../../../component/ui/EmptyState";
import Button from "../../../../component/ui/Button";
import { Field, Select } from "../../../../component/ui/Field";

const getMonthYear = (date) => {
    const dateObj = new Date(date);
    const month = dateObj.toLocaleString('default', { month: 'long' }); // Full month name
    const year = dateObj.getFullYear();
    return `${month} ${year}`;
};

const Progress = () => {
    const [selectedName, setSelectedName] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [allNames, setAllNames] = useState([]);
    const [allmonths, setAllmonths] = useState([])
    const SecureAxios = useSecureAxios()
    const { workseetUpdate } = useContext(taskContext)

    const { data, refetch, isPending, isFetching, isError } = useQuery({
        queryKey: ['employee-Task', selectedName, selectedMonth, workseetUpdate],
        queryFn: async () => {
            const res = await SecureAxios.get('/work-sheet', {
                params: {
                    name: selectedName || undefined,
                    month: selectedMonth || undefined,
                },
            });
            return res.data;
        },
        // Keep showing the current rows while a new filter loads
        placeholderData: keepPreviousData,
    });
    // `data` keeps the same reference between renders; a `= []` default would not,
    // which would re-run the effect below on every render while loading
    const tasks = data || [];

    useEffect(() => {
        if (workseetUpdate) refetch()
    }, [workseetUpdate, refetch]);

    // Options for the filters come from every record, not just the filtered ones
    useEffect(() => {
        const loadFilterOptions = async () => {
            try {
                const res = await SecureAxios.get('/work-sheet')
                setAllNames(Array.from(new Set(res.data.map((rec) => rec.name))));
                setAllmonths(Array.from(new Set(res.data.map((rec) => getMonthYear(rec.date)))));
            } catch {
                // filters keep their previous options
            }
        }
        loadFilterOptions()
    }, [SecureAxios, data, workseetUpdate])

    const totalHours = tasks.reduce((sum, record) => sum + (parseFloat(record.hoursWorked) || 0), 0);
    const people = new Set(tasks.map(t => t.email)).size;
    const sorted = [...tasks].sort((a, b) => new Date(b.date) - new Date(a.date));
    const filtered = selectedName || selectedMonth;

    const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const columns = [
        {
            id: 'employee', header: 'Employee', cell: r => (
                <div className="min-w-0">
                    <p className="truncate font-medium text-ink-800 dark:text-white">{r.name}</p>
                    <p className="truncate text-sm text-ink-400">{r.email}</p>
                </div>
            )
        },
        { id: 'task', header: 'Task', cell: r => r.task },
        { id: 'date', header: 'Date', cell: r => <span className="num">{formatDate(r.date)}</span> },
        { id: 'month', header: 'Month', cell: r => getMonthYear(r.date) },
        {
            id: 'hours', header: 'Hours', align: 'right', cell: r => (
                <span className="num rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 dark:bg-amber-700/30 dark:text-amber-300">{r.hoursWorked} h</span>
            )
        },
    ];

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || Progress</title>
            </Helmet>

            <DashHeader
                title="Progress"
                description="Work logged by your team. Filter by employee or month to see the hours behind a salary."
            />

            {/* Filters */}
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 dark:border-line-dark dark:bg-ink-900 sm:flex-row sm:items-end">
                <Field id="filter-name" label="Employee" className="sm:w-64">
                    <Select id="filter-name" value={selectedName} onChange={(e) => setSelectedName(e.target.value)}>
                        <option value="">All employees</option>
                        {allNames.map((name) => <option key={name} value={name}>{name}</option>)}
                    </Select>
                </Field>
                <Field id="filter-month" label="Month" className="sm:w-56">
                    <Select id="filter-month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}>
                        <option value="">All months</option>
                        {allmonths.map((month) => <option key={month} value={month}>{month}</option>)}
                    </Select>
                </Field>
                {filtered && (
                    <Button variant="ghost" onClick={() => { setSelectedName(""); setSelectedMonth(""); }}>
                        Clear filters
                    </Button>
                )}
                {isFetching && !isPending && (
                    <span role="status" className="flex items-center gap-2 text-sm text-ink-400 sm:ml-auto sm:pb-3">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-100 border-t-brand-600" /> Updating…
                    </span>
                )}
            </div>

            {isError ? (
                <EmptyState icon={FiAlertCircle} tone="danger" title="Work records couldn’t be loaded" description="The server didn’t respond. Refresh the page to try again." />
            ) : (
                <>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <StatTile icon={FiClock} tone="amber" label="Total hours" value={`${totalHours} h`} hint={filtered ? 'For the selected filters' : 'All records'} loading={isPending} />
                        <StatTile icon={FiClipboard} label="Entries" value={tasks.length} hint="Work sheet rows" loading={isPending} />
                        <StatTile icon={FiUsers} tone="neutral" label="Employees" value={people} hint="With logged work" loading={isPending} />
                    </div>

                    <DataTable
                        caption="Work records"
                        columns={columns}
                        data={sorted}
                        getRowId={r => r._id}
                        loading={isPending}
                        empty={
                            <EmptyState
                                icon={FiBarChart2}
                                title={filtered ? 'No work matches these filters' : 'No work logged yet'}
                                description={filtered ? 'Try another employee or month, or clear the filters.' : 'Entries appear here as employees fill in their work sheets.'}
                            />
                        }
                        mobileCard={r => (
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="truncate font-semibold text-ink-800 dark:text-white">{r.name}</p>
                                    <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-300">{r.task}</p>
                                    <p className="num mt-0.5 text-sm text-ink-400">{formatDate(r.date)}</p>
                                </div>
                                <span className="num shrink-0 rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 dark:bg-amber-700/30 dark:text-amber-300">{r.hoursWorked} h</span>
                            </div>
                        )}
                    />
                </>
            )}
        </div>
    );
};

export default Progress;
