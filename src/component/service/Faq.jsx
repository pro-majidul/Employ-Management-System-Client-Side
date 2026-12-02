import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import { Section, SectionHeading } from '../ui/Section';
import { Stagger, StaggerItem } from '../ui/Motion';

const faqData = [
    {
        question: "Who can create an account?",
        answer: "Anyone can register as an Employee or as HR. Admin accounts are set up by your organization, and admins can promote employees to HR.",
    },
    {
        question: "How does an employee get paid?",
        answer: "HR verifies the employee, then sends a payment request for a month and year. An admin pays the request by card through Stripe, and the payment appears in the employee’s payment history.",
    },
    {
        question: "Why can’t HR pay some employees?",
        answer: "Payment is only available for verified employees. HR can verify someone from the Employee list in the dashboard.",
    },
    {
        question: "Can a salary be lowered?",
        answer: "No. Admins can raise an employee’s salary, but the app does not allow a salary to be reduced.",
    },
    {
        question: "What happens when an employee is fired?",
        answer: "The employee is marked as fired in the admin’s employee list and can no longer sign in.",
    },
    {
        question: "Is card information stored in the app?",
        answer: "No. Card details are entered in a Stripe form and processed by Stripe. The app only keeps the transaction ID.",
    },
];

const Faq = () => {
    return (
        <Section>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
                <div>
                    <SectionHeading
                        title="Questions and answers"
                        description="How accounts, verification and payments work."
                    />
                    <p className="mt-6 text-ink-500 dark:text-ink-300">
                        Something else?{' '}
                        <Link to="/contactus" className="font-semibold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300">
                            Contact us
                        </Link>
                    </p>
                </div>

                <Stagger stagger={0.06} className="divide-y divide-line border-y border-line dark:divide-line-dark dark:border-line-dark">
                    {faqData.map((faq) => (
                        <StaggerItem key={faq.question}>
                            <details className="group">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-left font-semibold text-ink-800 transition-colors duration-200 hover:text-brand-700 dark:text-white dark:hover:text-brand-200 [&::-webkit-details-marker]:hidden">
                                    <span className="text-lg transition-transform duration-200 group-hover:translate-x-1">{faq.question}</span>
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-400 transition-all duration-200 group-hover:bg-brand-50 group-hover:text-brand-700 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white dark:group-hover:bg-ink-800 dark:group-open:bg-brand-500">
                                        <FiPlus aria-hidden="true" className="h-5 w-5" />
                                    </span>
                                </summary>
                                <p className="max-w-2xl pb-6 pr-10 leading-relaxed text-ink-500 dark:text-ink-300">{faq.answer}</p>
                            </details>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </Section>
    );
};

export default Faq;
