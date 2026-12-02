/* eslint-disable react/prop-types */
import { FiCheck, FiX } from "react-icons/fi";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal, Stagger, StaggerItem } from "../ui/Motion";

// Each row compares the same task, the old way vs. with the app
const rows = [
    {
        topic: "Logging hours",
        before: "Hours sent over chat and copied into a spreadsheet",
        after: "Employees add each task to their own work sheet",
    },
    {
        topic: "Checking the work",
        before: "Someone adds up rows by hand at the end of the month",
        after: "HR filters by employee and month and sees the total",
    },
    {
        topic: "Who gets paid",
        before: "Anyone on the sheet, whether confirmed or not",
        after: "Only employees HR has verified can be paid",
    },
    {
        topic: "Paying salaries",
        before: "Bank transfers tracked in a separate file",
        after: "Admins pay by card through Stripe, in the dashboard",
    },
    {
        topic: "Proof of payment",
        before: "Screenshots and “did you get it?” messages",
        after: "Each payment saved with its Stripe transaction ID",
    },
];

const BeforeAfter = () => {
    return (
        <Section>
            <SectionHeading
                align="center"
                title="Goodbye, payroll spreadsheet"
                description="The same monthly routine, without the copy-pasting, the guesswork or the missing receipts."
            />

            <Reveal delay={0.1} className="mx-auto mt-14 max-w-5xl">
                {/* Column headers */}
                <div className="hidden grid-cols-[10rem_1fr_1fr] gap-4 px-5 pb-4 md:grid">
                    <span />
                    <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-ink-400">
                        <span className="h-2 w-2 rounded-full bg-ink-300" /> The old way
                    </span>
                    <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                        <span className="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-300" /> With EMS
                    </span>
                </div>

                <Stagger as="ul" stagger={0.08} className="space-y-3">
                    {rows.map((row) => (
                        <StaggerItem
                            as="li"
                            key={row.topic}
                            className="group grid gap-3 rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow,background-color] duration-300 hover:border-brand-200 hover:shadow-[0_18px_40px_-28px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-800 md:grid-cols-[10rem_1fr_1fr] md:items-center md:gap-4"
                        >
                            <p className="font-display font-bold text-ink-800 dark:text-white">{row.topic}</p>

                            {/* Before: fades and strikes through on hover */}
                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-danger-50 text-danger-600 dark:bg-red-900/40 dark:text-red-300">
                                    <FiX className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <p className="text-ink-500 decoration-ink-300 transition-[opacity,text-decoration-color] duration-300 group-hover:line-through group-hover:opacity-60 dark:text-ink-300">
                                    <span className="sr-only">Before: </span>{row.before}
                                </p>
                            </div>

                            {/* After: check pops on hover */}
                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-50 text-success-700 transition-colors duration-300 group-hover:bg-success-600 group-hover:text-white dark:bg-emerald-900/40 dark:text-emerald-300">
                                    <FiCheck className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
                                </span>
                                <p className="font-medium text-ink-700 dark:text-ink-100">
                                    <span className="sr-only">With EMS: </span>{row.after}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Reveal>
        </Section>
    );
};

export default BeforeAfter;
