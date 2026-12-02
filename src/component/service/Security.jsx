/* eslint-disable react/prop-types */
import { motion } from "motion/react";
import { FiCreditCard, FiKey, FiLock, FiUserX, FiUsers } from "react-icons/fi";
import { Container } from "../ui/Section";
import { Reveal, Stagger, StaggerItem } from "../ui/Motion";

const points = [
    {
        icon: FiCreditCard,
        title: "Card details never touch our servers",
        description: "Salaries are paid through Stripe. The card number goes straight to Stripe and only the transaction ID is saved.",
    },
    {
        icon: FiKey,
        title: "Secure sign-in with Firebase",
        description: "Accounts use Firebase Authentication with email and password or Google, and every request is checked with a token.",
    },
    {
        icon: FiUsers,
        title: "Each role sees only its own tools",
        description: "Employees, HR and admins get separate dashboards. Pages outside your role stay locked, even by direct link.",
    },
    {
        icon: FiUserX,
        title: "Access ends when the job does",
        description: "When an admin fires an employee, that account can no longer sign in to the dashboard.",
    },
];

const Security = () => {
    return (
        <section className="relative isolate overflow-hidden bg-ink-800 py-16 text-ink-100 dark:bg-ink-900 md:py-24">
            {/* Grid texture + glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />

            <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
                <Reveal>
                    {/* Animated lock badge */}
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <motion.span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl bg-brand-500/40"
                            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                        />
                        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_12px_30px_-10px_rgba(52,69,196,0.9)]">
                            <FiLock className="h-7 w-7" aria-hidden="true" />
                        </span>
                    </div>

                    <h2 className="mt-8 text-3xl font-bold leading-tight text-white md:text-4xl">
                        Payroll data deserves real protection
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-300">
                        Salaries and personal details are sensitive. The app is built so people only see what their role allows, and money moves through Stripe.
                    </p>
                </Reveal>

                <Stagger as="ul" stagger={0.09} className="grid gap-4 sm:grid-cols-2">
                    {points.map(({ icon: Icon, title, description }) => (
                        <StaggerItem
                            as="li"
                            key={title}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-[border-color,background-color] duration-300 hover:border-brand-300/50 hover:bg-white/[0.07]"
                        >
                            {/* Glow that appears on hover */}
                            <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-400/0 blur-2xl transition-colors duration-500 group-hover:bg-brand-400/30" />
                            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-200 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h3 className="relative mt-5 text-lg font-bold text-white">{title}</h3>
                            <p className="relative mt-2 leading-relaxed text-ink-300">{description}</p>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
};

export default Security;
