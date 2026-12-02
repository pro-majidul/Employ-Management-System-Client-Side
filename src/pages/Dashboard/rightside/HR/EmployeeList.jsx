/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import { FiAlertCircle, FiArrowRight, FiUsers } from "react-icons/fi";
import useSecureAxios from "../../../../hooks/useSecureAxios";
import useEmployeData from "../../../../hooks/useEmployeData";
import DashHeader from "../../../../component/ui/DashHeader";
import DataTable from "../../../../component/ui/DataTable";
import Modal from "../../../../component/ui/Modal";
import Button from "../../../../component/ui/Button";
import Badge from "../../../../component/ui/Badge";
import Avatar from "../../../../component/ui/Avatar";
import Switch from "../../../../component/ui/Switch";
import EmptyState from "../../../../component/ui/EmptyState";
import { Field, Input, Select } from "../../../../component/ui/Field";
import { formatCurrency } from "../../../../component/ui/format";

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const Person = ({ emp }) => (
    <div className="flex min-w-0 items-center gap-3">
        <Avatar src={emp.image} name={emp.name} className="h-9 w-9 text-xs" />
        <div className="min-w-0">
            <p className="truncate font-medium text-ink-800 dark:text-white">{emp.name}</p>
            <p className="truncate text-sm text-ink-400">{emp.email}</p>
        </div>
    </div>
);

const EmployeeList = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null); // Employee being paid
    const [sending, setSending] = useState(false);
    const [togglingId, setTogglingId] = useState(null);
    const secureAxios = useSecureAxios();
    const [employees, isLoading, isError, refetch] = useEmployeData()

    // Toggle verification status
    const toggleVerification = async ({ id, isVerified, name }) => {
        setTogglingId(id)
        try {
            await secureAxios.patch(`/users/employees/${id}`, { isVerified });
            await refetch()
            toast.success(isVerified ? `${name} is verified` : `${name} is no longer verified`)
        } catch {
            toast.error('The change wasn’t saved. Try again.')
        } finally {
            setTogglingId(null)
        }
    }

    // Send a salary payment request (an admin pays it from Payroll)
    const handlePayment = async ({ id, month, year, salary, email, name }) => {
        setSending(true)
        try {
            const res = await secureAxios.post('/payrole', {
                employeeId: id,
                month,
                year,
                email,
                salary,
                name
            });
            if (res.data.insertedId) {
                refetch()
                toast.success(`Payment request sent for ${name}, ${month} ${year}`)
                setModalOpen(false)
            }
        } catch (err) {
            toast.error(err?.response?.data?.message || 'The request wasn’t sent. Try again.')
            setModalOpen(false);
        } finally {
            setSending(false)
        }
    }

    const openPayment = (emp) => {
        setSelectedEmployee(emp);
        setModalOpen(true);
    }

    const verifySwitch = (emp) => (
        <div className="flex items-center gap-2.5">
            <Switch
                checked={!!emp.isVerified}
                disabled={togglingId === emp._id}
                label={`${emp.name} verified`}
                onChange={(next) => toggleVerification({ id: emp._id, isVerified: next, name: emp.name })}
            />
            <span className={`text-sm font-medium ${emp.isVerified ? 'text-success-700 dark:text-emerald-300' : 'text-ink-400'}`}>
                {emp.isVerified ? 'Verified' : 'Not verified'}
            </span>
        </div>
    );

    const payButton = (emp) => (
        <Button
            size="sm"
            disabled={!emp.isVerified}
            onClick={() => openPayment(emp)}
            title={emp.isVerified ? undefined : 'Verify this employee first'}
        >
            Request payment
        </Button>
    );

    const detailsLink = (emp) => (
        <Link
            to={`/dashboard/details/${emp.email}`}
            className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300"
        >
            Details
            <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
    );

    const columns = [
        { id: 'name', header: 'Employee', cell: emp => <Person emp={emp} /> },
        { id: 'verified', header: 'Verified', cell: verifySwitch },
        { id: 'bank', header: 'Bank account', cell: emp => <span className="num">{emp.bankAccountNo}</span> },
        { id: 'salary', header: 'Salary', align: 'right', cell: emp => <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(emp.salary)}</span> },
        { id: 'pay', header: 'Pay', cell: payButton },
        { id: 'details', header: <span className="sr-only">Details</span>, align: 'right', cell: detailsLink },
    ];

    const unverified = employees.filter(e => !e.isVerified).length;
    const now = new Date();

    return (
        <div className="space-y-8">
            <Helmet>
                <title>Employee Management || Employee List</title>
            </Helmet>

            <DashHeader
                title="Employee list"
                description="Verify employees, then request their monthly salary. Admins pay requests from Payroll."
                actions={!isLoading && !isError && (
                    <div className="flex gap-2">
                        <Badge tone="neutral">{employees.length} employees</Badge>
                        {unverified > 0 && <Badge tone="danger">{unverified} not verified</Badge>}
                    </div>
                )}
            />

            {isError ? (
                <EmptyState
                    icon={FiAlertCircle}
                    tone="danger"
                    title="Employees couldn’t be loaded"
                    description="The server didn’t respond. Refresh the page to try again."
                />
            ) : (
                <DataTable
                    caption="Employees"
                    columns={columns}
                    data={employees}
                    getRowId={emp => emp._id}
                    loading={isLoading}
                    empty={<EmptyState icon={FiUsers} title="No employees yet" description="Employees appear here after they create an account." />}
                    mobileCard={emp => (
                        <div className="space-y-4">
                            <div className="flex items-start justify-between gap-3">
                                <Person emp={emp} />
                                <p className="num shrink-0 font-semibold text-ink-800 dark:text-white">{formatCurrency(emp.salary)}</p>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                {verifySwitch(emp)}
                                {detailsLink(emp)}
                            </div>
                            <div>{payButton(emp)}</div>
                        </div>
                    )}
                />
            )}

            {/* Payment request */}
            <Modal
                open={modalOpen}
                onClose={() => !sending && setModalOpen(false)}
                title="Request payment"
                description={selectedEmployee ? `Send ${selectedEmployee.name}’s salary to an admin for payment.` : undefined}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setModalOpen(false)} disabled={sending}>Cancel</Button>
                        <Button type="submit" form="payment-request" loading={sending}>Send request</Button>
                    </>
                }
            >
                {selectedEmployee && (
                    <form
                        id="payment-request"
                        className="space-y-4"
                        onSubmit={(e) => {
                            e.preventDefault();
                            const month = e.target.month.value;
                            const year = e.target.year.value;
                            handlePayment({
                                id: selectedEmployee._id,
                                month,
                                email: selectedEmployee.email,
                                year,
                                salary: selectedEmployee.salary,
                                name: selectedEmployee.name
                            });
                        }}
                    >
                        <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3 dark:bg-ink-800">
                            <span className="text-sm text-ink-500 dark:text-ink-300">Monthly salary</span>
                            <span className="num font-display text-xl font-bold text-ink-800 dark:text-white">{formatCurrency(selectedEmployee.salary)}</span>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field id="month" label="Month">
                                <Select id="month" name="month" required defaultValue={MONTHS[now.getMonth()]}>
                                    {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                                </Select>
                            </Field>
                            <Field id="year" label="Year">
                                <Input id="year" type="number" name="year" required min="2000" defaultValue={now.getFullYear()} />
                            </Field>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default EmployeeList;
