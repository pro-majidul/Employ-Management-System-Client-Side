import { motion } from "motion/react";
import useAuth from "../../hooks/UseAuth";
import Button from "../ui/Button";
import { Stagger, StaggerItem } from "../ui/Motion";

const ease = [0.22, 1, 0.36, 1];
import Badge from "../ui/Badge";
import { Container } from "../ui/Section";
import { formatCurrency } from "../ui/format";

// Sample rows for the product preview (illustrative, not live data)
const previewRows = [
    { task: 'Sales', date: 'Mar 3', hours: 7 },
    { task: 'Support', date: 'Mar 4', hours: 6 },
    { task: 'Content', date: 'Mar 5', hours: 8 },
    { task: 'Paper-work', date: 'Mar 6', hours: 4 },
];

/** A static, styled preview of the real work sheet and payroll screens. */
const ProductPreview = () => {
    const total = previewRows.reduce((sum, r) => sum + r.hours, 0);
    return (
        <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Work sheet card: slides in from the right, lifts on hover */}
            <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.25 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-line bg-white p-5 shadow-pop dark:border-line-dark dark:bg-ink-900"
            >
                <div className="flex items-baseline justify-between gap-4">
                    <div>
                        <p className="font-display text-lg font-bold text-ink-800 dark:text-white">Work sheet</p>
                        <p className="text-sm text-ink-400">Week of March 3, 2026</p>
                    </div>
                    <p className="text-sm text-ink-500 dark:text-ink-300">
                        <span className="num font-display text-2xl font-bold text-ink-800 dark:text-white">{total}</span> h logged
                    </p>
                </div>
                <table className="mt-4 w-full text-sm">
                    <thead>
                        <tr className="text-left text-ink-400">
                            <th className="pb-2 font-medium">Task</th>
                            <th className="pb-2 font-medium">Date</th>
                            <th className="pb-2 text-right font-medium">Hours</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line dark:divide-line-dark">
                        {previewRows.map((row, i) => (
                            <motion.tr
                                key={row.task}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.55 + i * 0.08 }}
                            >
                                <td className="py-2.5 font-medium text-ink-700 dark:text-ink-100">{row.task}</td>
                                <td className="num py-2.5 text-ink-500 dark:text-ink-300">{row.date}</td>
                                <td className="py-2.5 text-right">
                                    <span className="num rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700 dark:bg-amber-700/30 dark:text-amber-300">{row.hours} h</span>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>

            {/* Payment card: stacked on small screens, tucked under the sheet's corner on large ones.
                Arrives last, like the payment at the end of the flow. */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease, delay: 0.95 }}
                whileHover={{ y: -4 }}
                className="relative mt-4 rounded-2xl border border-line bg-white p-5 shadow-pop dark:border-line-dark dark:bg-ink-900 lg:-ml-12 lg:-mt-3 lg:w-72"
            >
                <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">NI</span>
                    <div className="min-w-0">
                        <p className="truncate font-semibold text-ink-800 dark:text-white">Nadia Islam</p>
                        <p className="text-sm text-ink-400">Salary for March 2026</p>
                    </div>
                </div>
                <div className="mt-4 flex items-end justify-between">
                    <p className="num font-display text-3xl font-bold text-ink-800 dark:text-white">{formatCurrency(6200)}</p>
                    <div className="flex flex-col items-end gap-1.5">
                        <Badge tone="brand">Verified by HR</Badge>
                        <Badge tone="success">Paid</Badge>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Banner = () => {
    const { user } = useAuth();
    return (
        <section className="relative overflow-hidden border-b border-line bg-white dark:border-line-dark dark:bg-ink-950">
            {/* Faint ruled lines, like a timesheet */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_bottom,theme(colors.ink.100)_1px,transparent_1px)] [background-size:100%_44px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] dark:opacity-30 dark:[background-image:linear-gradient(to_bottom,theme(colors.ink.700)_1px,transparent_1px)]"
            />
            <Container className="relative grid items-center gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pb-24">
                <Stagger onMount stagger={0.1}>
                    <StaggerItem as="h1" className="text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
                        Hours, pay and people in one place
                    </StaggerItem>
                    <StaggerItem as="p" className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500 dark:text-ink-300">
                        Employees log their hours, HR verifies the work and requests pay, and admins pay salaries
                        securely through Stripe. Everyone works from the same record.
                    </StaggerItem>
                    <StaggerItem className="mt-9 flex flex-col gap-3 sm:flex-row">
                        {user ? (
                            <Button to="/dashboard" size="lg">Open dashboard</Button>
                        ) : (
                            <Button to="/signup" size="lg">Create an account</Button>
                        )}
                        <Button href="#how-it-works" variant="secondary" size="lg">See how it works</Button>
                    </StaggerItem>
                </Stagger>

                <div className="lg:pl-8">
                    <ProductPreview />
                </div>
            </Container>
        </section>
    );
};

export default Banner;
