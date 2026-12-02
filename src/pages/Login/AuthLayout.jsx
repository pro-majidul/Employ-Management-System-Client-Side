/* eslint-disable react/prop-types */
import { motion } from "motion/react";
import Badge from "../../component/ui/Badge";
import { Stagger, StaggerItem } from "../../component/ui/Motion";
import logo from "../../assets/logo.png";

const roleTone = { Employee: "amber", HR: "brand", Admin: "neutral" };

/**
 * Split layout for sign in / sign up.
 * Left (large screens only): brand panel with what each role can do.
 * Right: the form card.
 */
const AuthLayout = ({ panelTitle, panelPoints, title, subtitle, children, footer }) => {
    return (
        <div className="mx-auto grid w-full max-w-content items-start gap-12 px-5 py-10 sm:px-8 md:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            {/* Brand panel */}
            <motion.aside
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden overflow-hidden rounded-2xl bg-ink-800 p-10 text-ink-100 dark:bg-ink-900 dark:ring-1 dark:ring-line-dark lg:sticky lg:top-24 lg:block"
            >
                {/* Ruled lines echo the home page hero */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:100%_44px]"
                />
                <div className="relative">
                    <img src={logo} alt="" className="h-10 w-10" />
                    <h2 className="mt-8 text-3xl font-bold leading-tight text-white">{panelTitle}</h2>
                    <Stagger as="ul" onMount stagger={0.12} className="mt-10 space-y-6">
                        {panelPoints.map((point) => (
                            <StaggerItem
                                as="li"
                                key={point.text}
                                className="group flex gap-4 rounded-xl p-3 -mx-3 transition-colors duration-200 hover:bg-white/5"
                            >
                                <div className="pt-0.5">
                                    <Badge tone={roleTone[point.role]} className="w-[4.75rem] justify-center">{point.role}</Badge>
                                </div>
                                <p className="leading-relaxed text-ink-200 transition-colors group-hover:text-white">{point.text}</p>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </motion.aside>

            {/* Form card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                className="mx-auto w-full max-w-xl rounded-2xl border border-line bg-white p-6 shadow-[0_24px_48px_-32px_rgba(23,33,58,0.35)] dark:border-line-dark dark:bg-ink-900 sm:p-10"
            >
                <h1 className="text-3xl font-bold">{title}</h1>
                {subtitle && <p className="mt-2 text-ink-500 dark:text-ink-300">{subtitle}</p>}
                <div className="mt-8">{children}</div>
                {footer && (
                    <p className="mt-8 border-t border-line pt-6 text-center text-sm text-ink-500 dark:border-line-dark dark:text-ink-300">
                        {footer}
                    </p>
                )}
            </motion.div>
        </div>
    );
};

/** "or" divider between the email form and Google sign-in */
export const OrDivider = () => (
    <div className="my-6 flex items-center gap-4 text-sm text-ink-400">
        <span className="h-px flex-1 bg-line dark:bg-line-dark" />
        or
        <span className="h-px flex-1 bg-line dark:bg-line-dark" />
    </div>
);

export default AuthLayout;
