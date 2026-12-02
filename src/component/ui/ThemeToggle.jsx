/* eslint-disable react/prop-types */
import { FiMoon, FiSun } from "react-icons/fi";
import useAuth from "../../hooks/UseAuth";

const ThemeToggle = ({ className = "" }) => {
    const { darkMode, setDarkMode } = useAuth();
    return (
        <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-800 dark:text-ink-300 dark:hover:bg-ink-800 dark:hover:text-white ${className}`}
        >
            {darkMode ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
        </button>
    );
};

export default ThemeToggle;
