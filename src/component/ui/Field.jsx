/* eslint-disable react/prop-types */
import { forwardRef, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

// Shared look for every text input, select and textarea
export const controlClasses =
    "block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink-800 placeholder:text-ink-300 " +
    "transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 " +
    "hover:border-ink-300 dark:hover:border-ink-500 " +
    "aria-[invalid=true]:border-danger-600 aria-[invalid=true]:focus:ring-danger-600/20 " +
    "disabled:cursor-not-allowed disabled:bg-ink-50 " +
    "dark:border-line-dark dark:bg-ink-900 dark:text-ink-100 dark:placeholder:text-ink-400 dark:focus:border-brand-300";

/** Label + control + hint/error, with the label wired to the control via `id`. */
export const Field = ({ id, label, hint, error, children, className = "" }) => (
    <div className={className}>
        {label && (
            <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">
                {label}
            </label>
        )}
        {children}
        {error ? (
            <p role="alert" className="mt-1.5 text-sm text-danger-600 dark:text-red-400">{error}</p>
        ) : hint ? (
            <p className="mt-1.5 text-sm text-ink-400">{hint}</p>
        ) : null}
    </div>
);

// forwardRef so react-hook-form's register() keeps working
export const Input = forwardRef(function Input({ className = "", ...props }, ref) {
    return <input ref={ref} className={`${controlClasses} ${className}`} {...props} />;
});

/** Password input with a show/hide button. */
export const PasswordInput = forwardRef(function PasswordInput({ className = "", ...props }, ref) {
    const [visible, setVisible] = useState(false);
    return (
        <div className="relative">
            <input ref={ref} type={visible ? "text" : "password"} className={`${controlClasses} pr-11 ${className}`} {...props} />
            <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-ink-400 transition-colors hover:text-ink-700 dark:hover:text-ink-100"
            >
                {visible ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
            </button>
        </div>
    );
});

export const Select = forwardRef(function Select({ className = "", children, ...props }, ref) {
    return (
        <select ref={ref} className={`${controlClasses} pr-9 ${className}`} {...props}>
            {children}
        </select>
    );
});

export const Textarea = forwardRef(function Textarea({ className = "", ...props }, ref) {
    return <textarea ref={ref} className={`${controlClasses} ${className}`} {...props} />;
});
