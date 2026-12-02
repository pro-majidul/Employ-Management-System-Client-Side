/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { PiSpinnerLight } from "react-icons/pi";

// Hover: solid buttons lift 2px with a soft coloured shadow; every button presses down on click.
const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap " +
    "transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out active:translate-y-0 active:scale-[0.98] " +
    "disabled:pointer-events-none disabled:opacity-50";

const lift = "hover:-translate-y-0.5";

const variants = {
    primary: `bg-brand-600 text-white hover:bg-brand-700 hover:shadow-[0_10px_24px_-10px_rgba(52,69,196,0.75)] dark:bg-brand-500 dark:hover:bg-brand-400 ${lift}`,
    secondary:
        `border border-line bg-white text-ink-800 hover:border-ink-300 hover:shadow-[0_10px_24px_-14px_rgba(23,33,58,0.35)] dark:border-line-dark dark:bg-ink-900 dark:text-ink-100 dark:hover:border-ink-500 dark:hover:bg-ink-800 ${lift}`,
    ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-800 dark:text-ink-200 dark:hover:bg-ink-800 dark:hover:text-white",
    danger: `bg-danger-600 text-white hover:bg-danger-700 hover:shadow-[0_10px_24px_-10px_rgba(194,59,54,0.7)] ${lift}`,
    inverse: `bg-white text-ink-800 hover:bg-ink-50 hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.5)] ${lift}`,
};

const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
};

const buttonClasses =({ variant = "primary", size = "md", block = false, className = "" } = {}) =>
    [base, variants[variant], sizes[size], block ? "w-full" : "", className].join(" ");

/**
 * One button for the whole app.
 * - `to` renders a router <Link>, `href` renders an <a>, otherwise a <button>.
 * - `loading` shows a spinner and disables the button.
 */
const Button = ({ to, href, variant, size, block, loading = false, className, children, type = "button", disabled, ...rest }) => {
    const classes = buttonClasses({ variant, size, block, className });
    const content = loading ? <PiSpinnerLight className="spin text-xl" aria-label="Loading" /> : children;

    if (to) {
        return <Link to={to} className={classes} {...rest}>{content}</Link>;
    }
    if (href) {
        return <a href={href} className={classes} {...rest}>{content}</a>;
    }
    return (
        <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
            {content}
        </button>
    );
};

export default Button;
