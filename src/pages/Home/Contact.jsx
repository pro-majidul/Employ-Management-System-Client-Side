import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiMail, FiPhone } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { Container, PageHeader } from '../../component/ui/Section';
import { Field, Input, Textarea } from '../../component/ui/Field';
import Button from '../../component/ui/Button';
import { Reveal, Stagger, StaggerItem } from '../../component/ui/Motion';

const channels = [
    {
        icon: FiPhone,
        label: 'Call us',
        value: '+88 01746637704',
        href: 'tel:+8801746637704',
    },
    {
        icon: FiMail,
        label: 'Email us',
        value: 'majidul123tub@gmail.com',
        href: 'mailto:majidul123tub@gmail.com',
    },
];

const topics = [
    'Setting up accounts for your team',
    'Payroll and Stripe payments',
    'Changing roles or salaries',
    'Problems signing in',
];

const Contact = () => {
    const [sending, setSending] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        const form = e.target;

        const info = {
            from_name: form.from_name.value,
            from_email: form.from_email.value,
            subject: form.subject.value,
            message: form.message.value,
        }

        setSending(true);
        emailjs
            .send('service_ggwkmsr', 'template_ud9cxne', info,
                'zTJh8Dk6Sk51W-Uy8',
            )
            .then(
                () => {
                    toast.success('Message sent. We’ll reply by email.');
                    form.reset();
                },
                () => {
                    toast.error('Your message wasn’t sent. Check your connection and try again.');
                }
            )
            .finally(() => setSending(false));
    };

    return (
        <>
            <Helmet>
                <title>Employee Management || Contact</title>
            </Helmet>

            <PageHeader
                title="Contact us"
                description="Questions about accounts, payroll or roles? Send a message and we’ll reply by email."
            />

            <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
                {/* Contact details */}
                <div>
                    <Stagger className="space-y-3">
                        {channels.map(({ icon: Icon, label, value, href }) => (
                            <StaggerItem key={label}>
                                <a
                                    href={href}
                                    className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_18px_40px_-28px_rgba(52,69,196,0.6)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700"
                                >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-900/50 dark:text-brand-200 dark:group-hover:bg-brand-500">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm text-ink-400">{label}</span>
                                        <span className="block truncate font-semibold text-ink-800 dark:text-white">{value}</span>
                                    </span>
                                </a>
                            </StaggerItem>
                        ))}
                    </Stagger>

                    <Reveal delay={0.15} className="mt-10">
                        <h2 className="font-sans text-base font-semibold">We can help with</h2>
                        <ul className="mt-4 space-y-2.5 text-ink-500 dark:text-ink-300">
                            {topics.map(topic => (
                                <li key={topic} className="flex gap-3">
                                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                                    {topic}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>

                {/* Message form */}
                <Reveal delay={0.1} className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_48px_-32px_rgba(23,33,58,0.35)] dark:border-line-dark dark:bg-ink-900 sm:p-10">
                    <h2 className="text-2xl font-bold">Send a message</h2>
                    <form onSubmit={sendEmail} className="mt-6 space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field id="name" label="Name">
                                <Input type="text" id="name" name="from_name" autoComplete="name" required placeholder="Your name" />
                            </Field>
                            <Field id="email" label="Email">
                                <Input type="email" id="email" name="from_email" autoComplete="email" required placeholder="you@company.com" />
                            </Field>
                        </div>
                        <Field id="subject" label="Subject">
                            <Input type="text" id="subject" name="subject" required placeholder="e.g. Adding HR accounts" />
                        </Field>
                        <Field id="message" label="Message">
                            <Textarea id="message" name="message" required rows={5} placeholder="Tell us what you need help with." />
                        </Field>
                        <Button type="submit" size="lg" loading={sending} className="w-full sm:w-auto">
                            Send message
                        </Button>
                    </form>
                </Reveal>
            </Container>
        </>
    );
};

export default Contact;
