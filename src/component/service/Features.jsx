import { FiBarChart2, FiClipboard, FiCreditCard, FiFileText, FiShield, FiUserCheck } from "react-icons/fi";
import { Section, SectionHeading } from "../ui/Section";
import { Stagger, StaggerItem } from "../ui/Motion";

const features = [
    {
        icon: FiClipboard,
        title: 'Work sheets',
        description: 'Add, edit and delete tasks with hours and dates. HR sees new entries in Progress straight away.',
    },
    {
        icon: FiUserCheck,
        title: 'Employee verification',
        description: 'HR confirms who is on the team before any salary can be requested for them.',
    },
    {
        icon: FiCreditCard,
        title: 'Card payments with Stripe',
        description: 'Admins pay salaries by card. Card details go to Stripe and are never stored by the app.',
    },
    {
        icon: FiFileText,
        title: 'Payment history',
        description: 'Employees see each paid month with the amount and the Stripe transaction ID.',
    },
    {
        icon: FiBarChart2,
        title: 'Salary over time',
        description: 'HR opens any employee to see a chart of their salary month by month.',
    },
    {
        icon: FiShield,
        title: 'Role-based access',
        description: 'Employees, HR and admins each see only their own tools. Fired employees can no longer sign in.',
    },
];

const Features = () => {
    return (
        <Section tone="white" className="border-y border-line dark:border-line-dark">
            <SectionHeading
                title="What’s included"
                description="The tools a small team needs to go from hours worked to salary paid."
            />
            {/* -mx-6 cancels the items' padding so text stays aligned with the heading */}
            <Stagger as="ul" stagger={0.07} className="-mx-6 mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {features.map(({ icon: Icon, title, description }) => (
                    <StaggerItem
                        as="li"
                        key={title}
                        // Lift via motion: its inline transform would override a CSS translate
                        whileHover={{ y: -6, transition: { duration: 0.25 } }}
                        className="group rounded-2xl border border-transparent p-6 transition-[background-color,border-color,box-shadow] duration-300 hover:border-line hover:bg-paper hover:shadow-[0_18px_40px_-28px_rgba(23,33,58,0.45)] dark:hover:border-line-dark dark:hover:bg-ink-950"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-900/50 dark:text-brand-200 dark:group-hover:bg-brand-500">
                            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 text-lg font-bold">{title}</h3>
                        <p className="mt-2 leading-relaxed text-ink-500 dark:text-ink-300">{description}</p>
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
};

export default Features;
