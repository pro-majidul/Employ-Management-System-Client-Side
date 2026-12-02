/* eslint-disable react/prop-types */

// Brand-coloured loader. `fullScreen` keeps the old behaviour (centred in the viewport).
const Spineer = ({ fullScreen = true, label = "Loading" }) => {
    return (
        <div
            role="status"
            className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "py-16"}`}
        >
            <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-brand-100 border-t-brand-600 dark:border-ink-700 dark:border-t-brand-300" />
            <span className="sr-only">{label}</span>
        </div>
    );
};

export default Spineer;
