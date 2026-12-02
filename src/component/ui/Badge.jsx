/* eslint-disable react/prop-types */
const tones = {
    neutral: "bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-200",
    brand: "bg-brand-50 text-brand-700 dark:bg-brand-900/60 dark:text-brand-200",
    success: "bg-success-50 text-success-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    danger: "bg-danger-50 text-danger-700 dark:bg-red-900/40 dark:text-red-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-700/30 dark:text-amber-300",
};

const Badge = ({ tone = "neutral", children, className = "" }) => (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}>
        {children}
    </span>
);

export default Badge;
