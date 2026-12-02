/* eslint-disable react/prop-types */
import { Reveal } from "./Motion";

/** Shown when a list has nothing in it, or a request failed. Says what happened and what to do. */
const EmptyState = ({ icon: Icon, title, description, action, tone = "neutral" }) => (
    <Reveal className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-16 text-center dark:border-line-dark">
        {Icon && (
            <span
                className={`flex h-12 w-12 items-center justify-center rounded-full ${tone === "danger"
                    ? "bg-danger-50 text-danger-600 dark:bg-red-900/40 dark:text-red-300"
                    : "bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300"}`}
            >
                <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
        )}
        <h2 className="mt-4 font-sans text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1.5 max-w-sm text-ink-500 dark:text-ink-300">{description}</p>}
        {action && <div className="mt-6">{action}</div>}
    </Reveal>
);

export default EmptyState;
