/* eslint-disable react/prop-types */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'antd';
import { useQuery } from '@tanstack/react-query';
import {
    FiAlertCircle, FiArrowRight, FiCheckCircle, FiClipboard, FiClock, FiCreditCard,
    FiDollarSign, FiEye, FiEyeOff, FiUserCheck, FiUserX, FiUsers,
} from 'react-icons/fi';
import useAuth from '../../../hooks/UseAuth';
import useRole from '../../../hooks/useRole';
import usePublicAxios from '../../../hooks/usePublicAxios';
import useSecureAxios from '../../../hooks/useSecureAxios';
import useEmployeData from '../../../hooks/useEmployeData';
import StatTile from '../../../component/ui/StatTile';
import Avatar from '../../../component/ui/Avatar';
import Badge from '../../../component/ui/Badge';
import { Reveal, Stagger, StaggerItem } from '../../../component/ui/Motion';
import { formatCurrency } from '../../../component/ui/format';
import { roleLabel, roleTone } from '../dashboardNav';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const isThisMonth = (date) => {
    const d = new Date(date), now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
};

const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

/* ---------- Shared building blocks ---------- */

const Panel = ({ title, action, children, className = '' }) => (
    <section className={`rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-ink-900 ${className}`}>
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 dark:border-line-dark">
            <h2 className="font-sans text-base font-semibold">{title}</h2>
            {action}
        </div>
        <div className="p-5">{children}</div>
    </section>
);

const PanelLink = ({ to, children }) => (
    <Link to={to} className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
        {children}
        <FiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
);

const PanelEmpty = ({ icon: Icon, children }) => (
    <div className="flex flex-col items-center py-8 text-center text-ink-500 dark:text-ink-300">
        <Icon className="h-6 w-6 text-ink-300" aria-hidden="true" />
        <p className="mt-2 max-w-xs">{children}</p>
    </div>
);

const Tiles = ({ children }) => (
    <Stagger stagger={0.06} className="grid gap-4 sm:grid-cols-2">
        {Array.isArray(children) ? children.map((c, i) => <StaggerItem key={i}>{c}</StaggerItem>) : <StaggerItem>{children}</StaggerItem>}
    </Stagger>
);

/* ---------- Employee ---------- */

const EmployeeOverview = ({ userInfo }) => {
    const { user } = useAuth();
    const secureAxios = useSecureAxios();

    // Same query as the Work sheet page, so the cache is shared
    const { data: tasks = [], isLoading: tasksLoading } = useQuery({
        queryKey: ['tasks', user?.email],
        enabled: !!user?.email,
        queryFn: async () => (await secureAxios.get(`/work-sheet/${user?.email}`)).data,
    });

    const { data: payments = [], isLoading: payLoading } = useQuery({
        queryKey: ['dashboard-payments', user?.email],
        enabled: !!user?.email,
        queryFn: async () => (await secureAxios.get(`/payment-history/${user?.email}?page=1&limit=100`)).data?.result || [],
    });

    const monthTasks = tasks.filter(t => isThisMonth(t.date));
    const monthHours = monthTasks.reduce((sum, t) => sum + (parseFloat(t.hoursWorked) || 0), 0);
    const lastPayment = [...payments].sort((a, b) =>
        (parseInt(b.year) - parseInt(a.year)) || (MONTHS.indexOf(b.month) - MONTHS.indexOf(a.month)))[0];
    const recent = [...tasks].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    return (
        <>
            <Tiles>
                <StatTile icon={FiClock} tone="amber" label="Hours this month" value={`${monthHours} h`} hint={`${monthTasks.length} work ${monthTasks.length === 1 ? 'entry' : 'entries'}`} loading={tasksLoading} />
                <StatTile icon={FiClipboard} label="Total entries" value={tasks.length} hint="In your work sheet" loading={tasksLoading} />
                <StatTile icon={FiDollarSign} tone="success" label="Monthly salary" value={userInfo?.salary ? formatCurrency(userInfo.salary) : '—'} hint={userInfo?.designation} loading={!userInfo} />
                <StatTile icon={FiCreditCard} tone="neutral" label="Last payment" value={lastPayment ? formatCurrency(lastPayment.salary) : '—'} hint={lastPayment ? `${lastPayment.month} ${lastPayment.year}` : 'No payments yet'} loading={payLoading} />
            </Tiles>

            <Reveal delay={0.1}>
                <Panel title="Recent work" action={<PanelLink to="/dashboard/work-sheet">Open work sheet</PanelLink>}>
                    {recent.length === 0 ? (
                        <PanelEmpty icon={FiClipboard}>No hours logged yet. Add your first task in the work sheet.</PanelEmpty>
                    ) : (
                        <ul className="divide-y divide-line dark:divide-line-dark">
                            {recent.map(task => (
                                <li key={task._id || task.id} className="-mx-2 flex items-center justify-between gap-4 rounded-lg px-2 py-3 transition-colors hover:bg-ink-50 dark:hover:bg-ink-800/60">
                                    <div>
                                        <p className="font-medium text-ink-800 dark:text-white">{task.task}</p>
                                        <p className="num text-sm text-ink-400">{new Date(task.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                                    </div>
                                    <span className="num rounded-md bg-amber-50 px-2 py-0.5 text-sm font-semibold text-amber-700 dark:bg-amber-700/30 dark:text-amber-300">{task.hoursWorked} h</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>
            </Reveal>
        </>
    );
};

/* ---------- HR ---------- */

const HrOverview = () => {
    const secureAxios = useSecureAxios();
    const [employees, isLoading] = useEmployeData();

    const { data: records = [], isLoading: recLoading } = useQuery({
        queryKey: ['dashboard-worksheet'],
        queryFn: async () => (await secureAxios.get('/work-sheet')).data,
    });

    const unverified = employees.filter(e => !e.isVerified);
    const monthHours = records.filter(r => isThisMonth(r.date)).reduce((s, r) => s + (parseFloat(r.hoursWorked) || 0), 0);

    return (
        <>
            <Tiles>
                <StatTile icon={FiUsers} label="Employees" value={employees.length} hint="On your team" loading={isLoading} />
                <StatTile icon={FiUserX} tone="danger" label="Awaiting verification" value={unverified.length} hint="Can’t be paid until verified" loading={isLoading} />
                <StatTile icon={FiUserCheck} tone="success" label="Verified" value={employees.length - unverified.length} hint="Ready for payment requests" loading={isLoading} />
                <StatTile icon={FiClock} tone="amber" label="Team hours this month" value={`${monthHours} h`} hint="From all work sheets" loading={recLoading} />
            </Tiles>

            <Reveal delay={0.1}>
                <Panel title="Awaiting verification" action={<PanelLink to="/dashboard/employee-list">Go to employee list</PanelLink>}>
                    {unverified.length === 0 ? (
                        <PanelEmpty icon={FiCheckCircle}>Everyone on your team is verified.</PanelEmpty>
                    ) : (
                        <ul className="divide-y divide-line dark:divide-line-dark">
                            {unverified.slice(0, 5).map(emp => (
                                <li key={emp._id} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-ink-50 dark:hover:bg-ink-800/60">
                                    <Avatar src={emp.image} name={emp.name} className="h-9 w-9 text-xs" />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium text-ink-800 dark:text-white">{emp.name}</p>
                                        <p className="truncate text-sm text-ink-400">{emp.designation}</p>
                                    </div>
                                    <Badge tone="danger">Not verified</Badge>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>
            </Reveal>
        </>
    );
};

/* ---------- Admin ---------- */

const AdminOverview = () => {
    const secureAxios = useSecureAxios();
    // Same query key and endpoint as the UseEmployee hook (shared cache), plus its loading flag
    const { data: employees = [], isLoading: loading } = useQuery({
        queryKey: ['all-Employees'],
        queryFn: async () => (await secureAxios.get('/all-employee-list')).data,
    });
    const active = employees.filter(e => !e.isFired);
    const payroll = active.reduce((s, e) => s + (Number(e.salary) || 0), 0);
    const top = [...active].sort((a, b) => b.salary - a.salary).slice(0, 5);

    return (
        <>
            <Tiles>
                <StatTile icon={FiUsers} label="People" value={employees.length} hint="Employees and HR" loading={loading} />
                <StatTile icon={FiUserCheck} tone="brand" label="HR staff" value={employees.filter(e => e.role === 'HR').length} hint="Can verify and request pay" loading={loading} />
                <StatTile icon={FiDollarSign} tone="success" label="Monthly payroll" value={formatCurrency(payroll)} hint="All active salaries" loading={loading} />
                <StatTile icon={FiUserX} tone="danger" label="Fired" value={employees.length - active.length} hint="Can no longer sign in" loading={loading} />
            </Tiles>

            <Reveal delay={0.1}>
                <Panel title="Highest monthly salaries" action={<PanelLink to="/dashboard/all-employee-list">Manage employees</PanelLink>}>
                    {top.length === 0 ? (
                        <PanelEmpty icon={FiUsers}>No employees yet.</PanelEmpty>
                    ) : (
                        <ul className="divide-y divide-line dark:divide-line-dark">
                            {top.map(emp => (
                                <li key={emp._id} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-ink-50 dark:hover:bg-ink-800/60">
                                    <Avatar src={emp.image} name={emp.name} className="h-9 w-9 text-xs" />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium text-ink-800 dark:text-white">{emp.name}</p>
                                        <p className="truncate text-sm text-ink-400">{emp.designation}</p>
                                    </div>
                                    <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(emp.salary)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Panel>
            </Reveal>
        </>
    );
};

/* ---------- Profile ---------- */

const ProfileCard = ({ user, userInfo, role }) => {
    const [showAccount, setShowAccount] = useState(false);
    const account = userInfo?.bankAccountNo ? String(userInfo.bankAccountNo) : '';
    const masked = account ? `•••• ${account.slice(-4)}` : '—';

    return (
        <section className="rounded-2xl border border-line bg-white p-6 dark:border-line-dark dark:bg-ink-900">
            <div className="flex items-center gap-4">
                <Avatar src={user?.photoURL} name={user?.displayName} className="h-16 w-16 text-lg ring-4 ring-brand-50 dark:ring-ink-800" />
                <div className="min-w-0">
                    <h2 className="truncate font-sans text-lg font-semibold">{user?.displayName}</h2>
                    {role && <Badge tone={roleTone[role] || 'neutral'} className="mt-1">{roleLabel[role] || role}</Badge>}
                </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                    <dt className="text-ink-400">Designation</dt>
                    <dd className="truncate text-right font-medium text-ink-800 dark:text-ink-100">{userInfo?.designation || '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                    <dt className="text-ink-400">Email</dt>
                    <dd className="truncate text-right font-medium text-ink-800 dark:text-ink-100">{user?.email}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <dt className="text-ink-400">Bank account</dt>
                    <dd className="flex items-center gap-2 font-medium text-ink-800 dark:text-ink-100">
                        <span className="num">{showAccount ? account : masked}</span>
                        {account && (
                            <button
                                type="button"
                                onClick={() => setShowAccount(!showAccount)}
                                aria-label={showAccount ? 'Hide bank account number' : 'Show bank account number'}
                                className="rounded-md p-1 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800 dark:hover:text-ink-100"
                            >
                                {showAccount ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                            </button>
                        )}
                    </dd>
                </div>
            </dl>
        </section>
    );
};

/* ---------- Page ---------- */

const ManDashboard = () => {
    const { user } = useAuth()
    const [role, roleLoading] = useRole()
    const publicAxios = usePublicAxios()

    const { data: userInfo, isError } = useQuery({
        queryKey: ['user-profile', user?.email],
        enabled: !!user?.email,
        queryFn: async () => (await publicAxios(`/users/${user.email}`)).data,
    });

    const firstName = (user?.displayName || '').split(' ')[0];
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className="space-y-8">
            <Stagger onMount stagger={0.08}>
                <StaggerItem as="p" className="text-sm text-ink-400">{today}</StaggerItem>
                <StaggerItem as="h1" className="mt-1 text-3xl font-bold md:text-4xl">
                    {greeting()}{firstName ? `, ${firstName}` : ''}
                </StaggerItem>
            </Stagger>

            {isError && (
                <p role="alert" className="flex items-center gap-2 rounded-xl bg-danger-50 px-4 py-3 text-sm text-danger-700 dark:bg-red-900/30 dark:text-red-300">
                    <FiAlertCircle className="h-4 w-4 shrink-0" /> Your profile details couldn’t be loaded. Refresh the page to try again.
                </p>
            )}

            <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
                <div className="min-w-0 space-y-6">
                    {roleLoading && <Tiles>{[0, 1, 2, 3].map(i => <StatTile key={i} label="Loading" loading />)}</Tiles>}
                    {role === 'Employee' && <EmployeeOverview userInfo={userInfo} />}
                    {role === 'HR' && <HrOverview />}
                    {role === 'admin' && <AdminOverview />}
                </div>

                <Stagger stagger={0.1} className="space-y-6">
                    <StaggerItem>
                        <ProfileCard user={user} userInfo={userInfo} role={role} />
                    </StaggerItem>
                    <StaggerItem>
                        <section className="overflow-hidden rounded-2xl border border-line bg-white p-2 dark:border-line-dark dark:bg-ink-900">
                            <Calendar fullscreen={false} />
                        </section>
                    </StaggerItem>
                </Stagger>
            </div>
        </div>
    );
};

export default ManDashboard;
