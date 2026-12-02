import Badge from "../ui/Badge";
import { Section, SectionHeading } from "../ui/Section";
import { Stagger, StaggerItem } from "../ui/Motion";

// The real pay flow in the app, in order. The role shows who does each step.
const steps = [
    {
        title: 'Log hours',
        role: 'Employee',
        description: 'Employees add each task to their work sheet with the hours worked and the date. They can edit or delete entries later.',
    },
    {
        title: 'Verify the employee',
        role: 'HR',
        description: 'HR reviews the employee list and marks people as verified. Only verified employees can be paid.',
    },
    {
        title: 'Review progress',
        role: 'HR',
        description: 'HR filters work records by employee and month to see the total hours behind each salary.',
    },
    {
        title: 'Request payment',
        role: 'HR',
        description: 'HR sends a payment request for a verified employee, for a specific month and year.',
    },
    {
        title: 'Pay the salary',
        role: 'Admin',
        description: 'An admin pays the request by card through Stripe. The transaction ID is saved to the employee’s payment history.',
    },
];

const roleTone = { Employee: 'amber', HR: 'brand', Admin: 'neutral' };

const OurService = () => {
    return (
        <Section id="how-it-works">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <SectionHeading
                        title="How it works"
                        description="Every salary starts with a logged hour. Each step happens in the dashboard of the person responsible for it."
                    />
                </div>

                <Stagger as="ol" stagger={0.12} className="relative">
                    {steps.map((step, index) => (
                        <StaggerItem as="li" key={step.title} className="group relative flex gap-5 pb-10 last:pb-0">
                            {/* Connector line between steps */}
                            {index < steps.length - 1 && (
                                <span aria-hidden="true" className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-line dark:bg-line-dark" />
                            )}
                            {/* Number fills with brand colour on hover */}
                            <span className="num relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white font-display text-base font-bold text-ink-800 transition-all duration-300 group-hover:scale-110 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white dark:border-line-dark dark:bg-ink-900 dark:text-white dark:group-hover:border-brand-400 dark:group-hover:bg-brand-500">
                                {index + 1}
                            </span>
                            <div className="pt-1.5 transition-transform duration-300 group-hover:translate-x-1">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h3 className="text-xl font-bold">{step.title}</h3>
                                    <Badge tone={roleTone[step.role]}>{step.role}</Badge>
                                </div>
                                <p className="mt-2 max-w-xl leading-relaxed text-ink-500 dark:text-ink-300">{step.description}</p>
                            </div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </Section>
    );
};

export default OurService;
