/* eslint-disable react/prop-types */

const tones = {
    brand: "bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-200",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-700/30 dark:text-amber-300",
    success: "bg-success-50 text-success-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    danger: "bg-danger-50 text-danger-700 dark:bg-red-900/40 dark:text-red-300",
    neutral: "bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-200",
};

/** One key figure: label, value and a short note. Shows a shimmer while `loading`. */
const StatTile = ({ icon: Icon, label, value, hint, tone = "brand", loading = false }) => (
    <div className="group h-full rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_18px_40px_-28px_rgba(52,69,196,0.55)] dark:border-line-dark dark:bg-ink-900 dark:hover:border-brand-700">
        <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-ink-500 dark:text-ink-300">{label}</p>
            {Icon && (
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${tones[tone]}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
            )}
        </div>
        {loading ? (
            <div className="mt-3 h-8 w-24 animate-pulse rounded bg-ink-100 dark:bg-ink-800" aria-label="Loading" />
        ) : (
            <p className="num mt-2 font-display text-3xl font-bold text-ink-800 dark:text-white">{value}</p>
        )}
        {hint && <p className="mt-1 truncate text-sm text-ink-400">{hint}</p>}
    </div>
);

export default StatTile;
