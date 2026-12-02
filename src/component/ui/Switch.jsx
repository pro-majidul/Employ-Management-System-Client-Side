/* eslint-disable react/prop-types */
import { motion } from "motion/react";

/** On/off toggle. `label` describes what it controls for screen readers. */
const Switch = ({ checked, onChange, label, disabled = false }) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 disabled:cursor-wait disabled:opacity-60 ${checked
            ? "justify-end bg-success-600 hover:bg-success-700"
            : "justify-start bg-ink-200 hover:bg-ink-300 dark:bg-ink-700 dark:hover:bg-ink-600"}`}
    >
        <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 34 }} className="h-5 w-5 rounded-full bg-white shadow" />
    </button>
);

export default Switch;
