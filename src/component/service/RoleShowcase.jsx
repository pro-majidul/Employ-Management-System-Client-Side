/* eslint-disable react/prop-types */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FiBriefcase, FiCheck, FiShield, FiUser } from "react-icons/fi";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Motion";
import Badge from "../ui/Badge";
import Avatar from "../ui/Avatar";
import { formatCurrency } from "../ui/format";

const ease = [0.22, 1, 0.36, 1];

/* ---------- Small illustrative previews of each role's dashboard (sample data) ---------- */

const PreviewFrame = ({ title, subtitle, children }) => (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-pop dark:border-line-dark dark:bg-ink-900">
        {/* Fake window bar */}
        <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-3 dark:border-line-dark dark:bg-ink-950">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/60" />
            <span className="ml-3 truncate text-xs font-medium text-ink-400">ems / dashboard / {title.toLowerCase()}</span>
        </div>
        <div className="p-5 sm:p-6">
            <p className="font-display text-lg font-bold text-ink-800 dark:text-white">{title}</p>
            <p className="text-sm text-ink-400">{subtitle}</p>
            <div className="mt-5">{children}</div>
        </div>
    </div>
);

const rowAnim = (i) => ({
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, ease, delay: 0.15 + i * 0.07 },
});

const EmployeePreview = () => {
    const rows = [
        { month: "March 2026", amount: 6200, tx: "pi_3Q…8fA2" },
        { month: "February 2026", amount: 5950, tx: "pi_3P…k21Z" },
        { month: "January 2026", amount: 5950, tx: "pi_3O…Qm7d" },
    ];
    return (
        <PreviewFrame title="Payment history" subtitle="Every paid month, with its Stripe receipt">
            <ul className="divide-y divide-line dark:divide-line-dark">
                {rows.map((r, i) => (
                    <motion.li key={r.month} {...rowAnim(i)} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                            <p className="font-medium text-ink-700 dark:text-ink-100">{r.month}</p>
                            <p className="num truncate text-xs text-ink-400">{r.tx}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="num font-semibold text-ink-800 dark:text-white">{formatCurrency(r.amount)}</span>
                            <Badge tone="success">Paid</Badge>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </PreviewFrame>
    );
};

const HrPreview = () => {
    const rows = [
        { name: "Nadia Islam", role: "Sales", verified: true },
        { name: "Rafi Ahmed", role: "Support", verified: true },
        { name: "Tania Rahman", role: "Content", verified: false },
    ];
    return (
        <PreviewFrame title="Employee list" subtitle="Verify people before their pay is requested">
            <ul className="divide-y divide-line dark:divide-line-dark">
                {rows.map((r, i) => (
                    <motion.li key={r.name} {...rowAnim(i)} className="flex items-center justify-between gap-3 py-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <Avatar name={r.name} className="h-9 w-9 text-xs" />
                            <div className="min-w-0">
                                <p className="truncate font-medium text-ink-700 dark:text-ink-100">{r.name}</p>
                                <p className="text-xs text-ink-400">{r.role}</p>
                            </div>
                        </div>
                        {r.verified ? (
                            <Badge tone="brand"><FiCheck className="h-3 w-3" aria-hidden="true" /> Verified</Badge>
                        ) : (
                            <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">Verify</span>
                        )}
                    </motion.li>
                ))}
            </ul>
        </PreviewFrame>
    );
};

const AdminPreview = () => {
    const rows = [
        { name: "Nadia Islam", month: "Mar 2026", amount: 6200, paid: true },
        { name: "Rafi Ahmed", month: "Mar 2026", amount: 5400, paid: false },
        { name: "Tania Rahman", month: "Mar 2026", amount: 4800, paid: false },
    ];
    return (
        <PreviewFrame title="Payroll" subtitle="Payment requests sent by HR">
            <ul className="divide-y divide-line dark:divide-line-dark">
                {rows.map((r, i) => (
                    <motion.li key={r.name} {...rowAnim(i)} className="flex items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                            <p className="truncate font-medium text-ink-700 dark:text-ink-100">{r.name}</p>
                            <p className="num text-xs text-ink-400">{r.month} · {formatCurrency(r.amount)}</p>
                        </div>
                        {r.paid ? (
                            <Badge tone="success">Paid</Badge>
                        ) : (
                            <span className="rounded-full bg-ink-800 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-ink-900">Pay</span>
                        )}
                    </motion.li>
                ))}
            </ul>
        </PreviewFrame>
    );
};

/* ---------- Role data ---------- */

const roles = [
    {
        key: "employee",
        label: "Employee",
        icon: FiUser,
        tagline: "Log the work. See the pay.",
        points: [
            "Add tasks to your work sheet with hours and date",
            "Edit or delete an entry if you made a mistake",
            "See every salary you were paid, month by month",
            "Keep the Stripe transaction ID for each payment",
        ],
        Preview: EmployeePreview,
    },
    {
        key: "hr",
        label: "HR",
        icon: FiBriefcase,
        tagline: "Check the work. Request the pay.",
        points: [
            "Verify employees before any salary is requested",
            "Filter work records by employee and month",
            "Open anyone’s details to see their salary chart",
            "Send a payment request for a specific month",
        ],
        Preview: HrPreview,
    },
    {
        key: "admin",
        label: "Admin",
        icon: FiShield,
        tagline: "Approve and pay, in one place.",
        points: [
            "Pay HR’s salary requests by card through Stripe",
            "Promote employees to HR or give a salary raise",
            "Fire an employee, which blocks their sign-in",
            "Switch between table and card views of the team",
        ],
        Preview: AdminPreview,
    },
];

const RoleShowcase = () => {
    const [activeKey, setActiveKey] = useState(roles[0].key);
    const reduceMotion = useReducedMotion();
    const role = roles.find((r) => r.key === activeKey);
    const shift = reduceMotion ? 0 : 16;

    const onKeyDown = (e) => {
        const i = roles.findIndex((r) => r.key === activeKey);
        if (e.key === "ArrowRight") setActiveKey(roles[(i + 1) % roles.length].key);
        if (e.key === "ArrowLeft") setActiveKey(roles[(i - 1 + roles.length) % roles.length].key);
    };

    return (
        <Section id="roles">
            <SectionHeading
                align="center"
                title="Built for everyone on the team"
                description="Each role gets its own dashboard with only the tools it needs. Pick one to see what it looks like."
            />

            {/* Tabs */}
            <Reveal delay={0.08} className="mt-10 flex justify-center">
                <div
                    role="tablist"
                    aria-label="Choose a role"
                    onKeyDown={onKeyDown}
                    className="inline-flex rounded-full border border-line bg-white p-1.5 shadow-sm dark:border-line-dark dark:bg-ink-900"
                >
                    {roles.map(({ key, label, icon: Icon }) => {
                        const isActive = key === activeKey;
                        return (
                            <button
                                key={key}
                                type="button"
                                role="tab"
                                id={`role-tab-${key}`}
                                aria-selected={isActive}
                                aria-controls="role-panel"
                                tabIndex={isActive ? 0 : -1}
                                onClick={() => setActiveKey(key)}
                                className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 sm:px-6 ${isActive ? "text-white" : "text-ink-500 hover:text-ink-800 dark:text-ink-300 dark:hover:text-white"}`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="role-pill"
                                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                        className="absolute inset-0 rounded-full bg-brand-600 shadow-[0_8px_20px_-8px_rgba(52,69,196,0.7)] dark:bg-brand-500"
                                    />
                                )}
                                <Icon className="relative h-4 w-4" aria-hidden="true" />
                                <span className="relative">{label}</span>
                            </button>
                        );
                    })}
                </div>
            </Reveal>

            {/* Panel */}
            <Reveal delay={0.14}>
                <div
                    id="role-panel"
                    role="tabpanel"
                    aria-labelledby={`role-tab-${activeKey}`}
                    className="relative mt-12 overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-white to-brand-50/60 p-6 dark:border-line-dark dark:from-ink-900 dark:to-ink-950 sm:p-10 lg:p-14"
                >
                    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl dark:bg-brand-700/20" />

                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={role.key}
                            initial={{ opacity: 0, y: shift }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -shift }}
                            transition={{ duration: 0.35, ease }}
                            className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                        >
                            <div>
                                <Badge tone="brand" className="px-3 py-1">For {role.label}</Badge>
                                <h3 className="mt-4 text-2xl font-bold md:text-3xl">{role.tagline}</h3>
                                <ul className="mt-6 space-y-3">
                                    {role.points.map((p, i) => (
                                        <motion.li
                                            key={p}
                                            initial={{ opacity: 0, x: reduceMotion ? 0 : -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.35, ease, delay: 0.1 + i * 0.06 }}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white dark:bg-brand-500">
                                                <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                            </span>
                                            <span className="leading-relaxed text-ink-600 dark:text-ink-200">{p}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            <motion.div aria-hidden="true" whileHover={{ y: -6, rotate: -0.5 }} transition={{ duration: 0.3 }}>
                                <role.Preview />
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </Reveal>
        </Section>
    );
};

export default RoleShowcase;
