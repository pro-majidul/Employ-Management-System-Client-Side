/* eslint-disable react/prop-types */
import { FiTrendingUp, FiUserPlus, FiUserX } from 'react-icons/fi';
import Avatar from '../../../../component/ui/Avatar';
import Badge from '../../../../component/ui/Badge';
import { Stagger, StaggerItem } from '../../../../component/ui/Motion';
import { formatCurrency } from '../../../../component/ui/format';

const roleLabel = (role = '') => (role === 'admin' ? 'Admin' : role);
const roleTone = { admin: 'neutral', HR: 'brand', Employee: 'amber' };

export const Person = ({ emp }) => (
    <div className="flex min-w-0 items-center gap-3">
        <Avatar src={emp.image} name={emp.name} className="h-9 w-9 text-xs" />
        <div className="min-w-0">
            <p className="truncate font-medium text-ink-800 dark:text-white">{emp.name}</p>
            <p className="truncate text-sm text-ink-400">{emp.email}</p>
        </div>
    </div>
);

export const StatusBadges = ({ emp }) => (
    <div className="flex flex-wrap gap-1.5">
        {emp.role && <Badge tone={roleTone[emp.role] || 'neutral'}>{roleLabel(emp.role)}</Badge>}
        {emp.isFired ? <Badge tone="danger">Fired</Badge> : <Badge tone="success">Active</Badge>}
    </div>
);

const ActionButton = ({ onClick, label, icon: Icon, danger }) => (
    <button
        type="button"
        onClick={onClick}
        className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${danger
            ? 'text-danger-600 hover:bg-danger-50 dark:text-red-300 dark:hover:bg-red-900/30'
            : 'text-ink-600 hover:bg-brand-50 hover:text-brand-700 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-brand-200'}`}
    >
        <Icon className="h-4 w-4" aria-hidden="true" /> {label}
    </button>
);

/** Make HR / Raise salary / Fire, shown only where they apply (same rules as before) */
export const EmployeeActions = ({ emp, onMakeHR, onFire, onSalary, className = 'justify-end' }) => (
    <div className={`flex flex-wrap gap-1 ${className}`}>
        {emp.role !== 'HR' && emp.role !== 'admin' && (
            <ActionButton label="Make HR" icon={FiUserPlus} onClick={() => onMakeHR(emp)} />
        )}
        <ActionButton label="Raise salary" icon={FiTrendingUp} onClick={() => onSalary(emp)} />
        {!emp.isFired && (
            <ActionButton danger label="Fire" icon={FiUserX} onClick={() => onFire(emp)} />
        )}
    </div>
);

const Card = ({ emp, onMakeHR, onFire, onSalary }) => (
    <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
            <Person emp={emp} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
                <dt className="text-ink-400">Designation</dt>
                <dd className="truncate font-medium text-ink-800 dark:text-ink-100">{emp.designation}</dd>
            </div>
            <div>
                <dt className="text-ink-400">Salary</dt>
                <dd className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(emp.salary)}</dd>
            </div>
            <div className="col-span-2">
                <dt className="text-ink-400">Bank account</dt>
                <dd className="num font-medium text-ink-800 dark:text-ink-100">{emp.bankAccountNo}</dd>
            </div>
        </dl>
        <div className="mt-4"><StatusBadges emp={emp} /></div>
        {/* Pushed to the bottom so action rows line up across cards */}
        <div className="mt-auto pt-4">
            <div className="border-t border-line pt-3 dark:border-line-dark">
                <EmployeeActions emp={emp} onMakeHR={onMakeHR} onFire={onFire} onSalary={onSalary} className="-ml-2.5" />
            </div>
        </div>
    </div>
);

const AllEmployCardView = ({ employees, loading, empty, onMakeHR, onFire, onSalary }) => {
    if (loading) {
        return (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
                {Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="h-56 animate-pulse rounded-2xl border border-line bg-white dark:border-line-dark dark:bg-ink-900" />
                ))}
            </ul>
        );
    }
    if (!employees.length) return empty;

    return (
        <Stagger as="ul" stagger={0.04} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {employees.map((emp) => (
                <StaggerItem
                    as="li"
                    key={emp._id}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`rounded-2xl border bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_40px_-28px_rgba(52,69,196,0.55)] dark:bg-ink-900 ${emp.isFired
                        ? 'border-line opacity-70 dark:border-line-dark'
                        : 'border-line hover:border-brand-200 dark:border-line-dark dark:hover:border-brand-700'}`}
                >
                    <Card emp={emp} onMakeHR={onMakeHR} onFire={onFire} onSalary={onSalary} />
                </StaggerItem>
            ))}
        </Stagger>
    );
};

AllEmployCardView.Card = Card;

export default AllEmployCardView;
