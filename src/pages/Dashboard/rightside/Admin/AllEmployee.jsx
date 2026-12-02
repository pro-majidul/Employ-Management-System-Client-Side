import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { FiAlertCircle, FiGrid, FiList, FiUsers } from "react-icons/fi";
import useSecureAxios from "../../../../hooks/useSecureAxios";
import AllEmployCardView, { EmployeeActions, Person, StatusBadges } from "./AllEmployCardView";
import DashHeader from "../../../../component/ui/DashHeader";
import DataTable from "../../../../component/ui/DataTable";
import Modal, { ConfirmDialog } from "../../../../component/ui/Modal";
import Button from "../../../../component/ui/Button";
import EmptyState from "../../../../component/ui/EmptyState";
import { Field, Input } from "../../../../component/ui/Field";
import { formatCurrency } from "../../../../component/ui/format";

const views = [
    { value: 'table', label: 'Table', icon: FiList },
    { value: 'card', label: 'Cards', icon: FiGrid },
];

const AllEmployee = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [newSalary, setNewSalary] = useState('');
    const [oldSalary, setOldSalary] = useState(0)
    const [salaryError, setSalaryError] = useState('')
    const [savingSalary, setSavingSalary] = useState(false)
    const [view, setView] = useState('table')
    const [confirm, setConfirm] = useState(null) // { type: 'fire' | 'hr', employee }
    const [working, setWorking] = useState(false)

    const secureAxios = useSecureAxios();
    // Same query key and endpoint as the UseEmployee hook, plus loading/error flags
    const { data: employees = [], refetch, isLoading, isError } = useQuery({
        queryKey: ['all-Employees'],
        queryFn: async () => (await secureAxios.get('/all-employee-list')).data,
    });

    const handleMakeHR = async (id) => {
        try {
            const res = await secureAxios.patch(`/admin/make-hr/${id}`);
            if (res.data.modifiedCount > 0) {
                toast.success(`${confirm?.employee?.name || 'Employee'} is now HR`)
            }
            refetch();
        } catch {
            toast.error('The role wasn’t changed. Try again.')
        }
    };

    const handleFire = async (id) => {
        try {
            const res = await secureAxios.patch(`/admin/fire/${id}`);
            if (res.data.modifiedCount > 0) {
                toast.success(`${confirm?.employee?.name || 'Employee'} has been fired`)
            }
            refetch();
        } catch {
            toast.error('The employee wasn’t fired. Try again.')
        }
    };

    // Runs the confirmed action
    const runConfirmed = async () => {
        setWorking(true)
        if (confirm.type === 'fire') await handleFire(confirm.employee._id)
        else await handleMakeHR(confirm.employee._id)
        setWorking(false)
        setConfirm(null)
    };

    const handleOpenSalaryModal = (employee) => {
        setSelectedEmployee(employee);
        setOldSalary(employee.salary)
        setNewSalary(employee.salary);
        setSalaryError('')
        setIsModalOpen(true);
    };

    const handleUpdateSalary = async (e) => {
        e?.preventDefault()
        // Salaries can only go up
        if (Number(newSalary) <= Number(oldSalary)) {
            return setSalaryError(`Enter an amount higher than the current salary of ${formatCurrency(oldSalary)}. Salaries can only be increased.`)
        }
        setSavingSalary(true)
        try {
            const res = await secureAxios.patch(`/admin/update-salary/${selectedEmployee._id}`, { newSalary: Number(newSalary) });
            if (res.data.modifiedCount > 0) {
                toast.success(`${selectedEmployee.name}’s salary is now ${formatCurrency(newSalary)}`)
            }
            refetch();
            setIsModalOpen(false);
        } catch {
            toast.error('The salary wasn’t updated. Try again.')
        } finally {
            setSavingSalary(false)
        }
    };

    const actionProps = {
        onMakeHR: (employee) => setConfirm({ type: 'hr', employee }),
        onFire: (employee) => setConfirm({ type: 'fire', employee }),
        onSalary: handleOpenSalaryModal,
    };

    const columns = [
        { id: 'name', header: 'Employee', cell: emp => <Person emp={emp} /> },
        { id: 'designation', header: 'Designation', cell: emp => emp.designation },
        { id: 'bank', header: 'Bank account', cell: emp => <span className="num">{emp.bankAccountNo}</span> },
        { id: 'salary', header: 'Salary', align: 'right', cell: emp => <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(emp.salary)}</span> },
        { id: 'status', header: 'Role & status', cell: emp => <StatusBadges emp={emp} /> },
        { id: 'actions', header: <span className="sr-only">Actions</span>, align: 'right', cell: emp => <EmployeeActions emp={emp} {...actionProps} /> },
    ];

    const empty = <EmptyState icon={FiUsers} title="No employees yet" description="People appear here after they create an account." />;

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || All Employee</title>
            </Helmet>

            <DashHeader
                title="All employees"
                description="Promote employees to HR, raise salaries, or fire someone. Every change asks for confirmation."
                actions={
                    <div role="group" aria-label="View" className="inline-flex rounded-lg border border-line bg-white p-1 dark:border-line-dark dark:bg-ink-900">
                        {views.map(({ value, label, icon: Icon }) => (
                            <button
                                key={value}
                                type="button"
                                aria-pressed={view === value}
                                onClick={() => setView(value)}
                                className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${view === value
                                    ? 'bg-brand-600 text-white dark:bg-brand-500'
                                    : 'text-ink-500 hover:bg-ink-50 hover:text-ink-800 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-white'}`}
                            >
                                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
                            </button>
                        ))}
                    </div>
                }
            />

            {isError ? (
                <EmptyState icon={FiAlertCircle} tone="danger" title="Employees couldn’t be loaded" description="The server didn’t respond. Refresh the page to try again." />
            ) : view === "table" ? (
                <DataTable
                    caption="All employees"
                    columns={columns}
                    data={employees}
                    getRowId={emp => emp._id}
                    loading={isLoading}
                    empty={empty}
                    // Phones always get cards
                    mobileCard={emp => <AllEmployCardView.Card emp={emp} {...actionProps} />}
                />
            ) : (
                <AllEmployCardView employees={employees} loading={isLoading} empty={empty} {...actionProps} />
            )}

            {/* Salary update */}
            <Modal
                open={isModalOpen}
                onClose={() => !savingSalary && setIsModalOpen(false)}
                title="Raise salary"
                description={selectedEmployee ? `Set a new monthly salary for ${selectedEmployee.name}.` : undefined}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)} disabled={savingSalary}>Cancel</Button>
                        <Button type="submit" form="salary-form" loading={savingSalary}>Save salary</Button>
                    </>
                }
            >
                <form id="salary-form" onSubmit={handleUpdateSalary} className="space-y-4">
                    <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3 dark:bg-ink-800">
                        <span className="text-sm text-ink-500 dark:text-ink-300">Current salary</span>
                        <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(oldSalary)}</span>
                    </div>
                    <Field id="new-salary" label="New monthly salary (USD)" hint="Salaries can only be increased." error={salaryError}>
                        <Input
                            id="new-salary"
                            type="number"
                            min="0"
                            inputMode="numeric"
                            value={newSalary}
                            aria-invalid={salaryError ? 'true' : 'false'}
                            onChange={(e) => { setNewSalary(e.target.value); setSalaryError('') }}
                        />
                    </Field>
                </form>
            </Modal>

            {/* Fire / Make HR confirmation */}
            <ConfirmDialog
                open={!!confirm}
                onClose={() => setConfirm(null)}
                onConfirm={runConfirmed}
                loading={working}
                tone={confirm?.type === 'fire' ? 'danger' : 'primary'}
                title={confirm?.type === 'fire' ? `Fire ${confirm?.employee?.name}?` : `Make ${confirm?.employee?.name} HR?`}
                message={confirm?.type === 'fire'
                    ? 'They will no longer be able to sign in. Their work and payment records are kept.'
                    : 'They will be able to verify employees, review progress and send payment requests.'}
                confirmLabel={confirm?.type === 'fire' ? 'Fire employee' : 'Make HR'}
            />
        </div>
    );
};

export default AllEmployee;
