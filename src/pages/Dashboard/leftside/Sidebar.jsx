/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "react-toastify";
import { FiArrowLeft, FiGrid, FiLogOut, FiX } from "react-icons/fi";
import useAuth from "../../../hooks/UseAuth";
import useRole from "../../../hooks/useRole";
import logo from '../../../assets/logo.png'
import Avatar from "../../../component/ui/Avatar";
import Badge from "../../../component/ui/Badge";
import { navByRole, roleLabel, roleTone } from "../dashboardNav";

const linkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${isActive
        ? 'bg-brand-50 text-brand-700 dark:bg-ink-800 dark:text-white'
        : 'text-ink-500 hover:translate-x-1 hover:bg-ink-50 hover:text-ink-800 dark:text-ink-300 dark:hover:bg-ink-800/60 dark:hover:text-white'}`;

// Bar on the left of the active link; slides between links when the page changes
const ActiveMarker = () => (
    <motion.span
        layoutId="sidebar-active"
        className="absolute inset-y-1.5 left-0 w-1 rounded-full bg-brand-600 dark:bg-brand-300"
    />
);

/** Sidebar contents, shared by the desktop column and the mobile drawer */
const SidebarContent = ({ onClose }) => {
    const { user, logoutUser } = useAuth()
    const [role, isLoading] = useRole()
    const items = navByRole[role] || []

    const handelLogOut = () => {
        logoutUser()
        toast.success('Signed out')
    }

    return (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 dark:border-line-dark">
                <Link to='/' className="flex items-center gap-2.5 rounded-lg">
                    <img src={logo} alt="" className="h-8 w-8" />
                    <span className="whitespace-nowrap font-display text-[15px] font-bold tracking-tight text-ink-800 dark:text-white">Employee Management</span>
                </Link>
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
                    >
                        <FiX className="h-5 w-5" />
                    </button>
                )}
            </div>

            {/* Navigation */}
            <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-5">
                <ul className="space-y-1">
                    <li>
                        <NavLink to='/dashboard' end className={linkClass}>
                            {({ isActive }) => (
                                <>
                                    {isActive && <ActiveMarker />}
                                    <FiGrid className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                                    Overview
                                </>
                            )}
                        </NavLink>
                    </li>
                </ul>

                <p className="mb-2 mt-7 px-3 text-xs font-semibold text-ink-400">
                    {isLoading ? 'Loading…' : role ? `${roleLabel[role] || role} tools` : 'Tools'}
                </p>
                <ul className="space-y-1">
                    {isLoading && Array.from({ length: 2 }).map((_, i) => (
                        <li key={i} className="mx-3 my-3 h-4 animate-pulse rounded bg-ink-100 dark:bg-ink-800" />
                    ))}
                    {items.map(({ to, label, icon: Icon }) => (
                        <li key={to}>
                            <NavLink to={to} className={linkClass}>
                                {({ isActive }) => (
                                    <>
                                        {isActive && <ActiveMarker />}
                                        <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                                        {label}
                                    </>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Signed-in user + exits */}
            <div className="shrink-0 border-t border-line p-3 dark:border-line-dark">
                <div className="flex items-center gap-3 rounded-xl px-2 py-2">
                    <Avatar src={user?.photoURL} name={user?.displayName} className="h-10 w-10 text-sm" />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink-800 dark:text-white">{user?.displayName || 'Signed in'}</p>
                        {role && <Badge tone={roleTone[role] || 'neutral'} className="mt-0.5">{roleLabel[role] || role}</Badge>}
                    </div>
                </div>
                <div className="mt-2 grid gap-1">
                    <Link
                        to='/'
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-800 dark:text-ink-300 dark:hover:bg-ink-800/60 dark:hover:text-white"
                    >
                        <FiArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
                    </Link>
                    <button
                        type="button"
                        onClick={handelLogOut}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink-500 transition-colors hover:bg-danger-50 hover:text-danger-700 dark:text-ink-300 dark:hover:bg-red-900/30 dark:hover:text-red-300"
                    >
                        <FiLogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                    </button>
                </div>
            </div>
        </div>
    );
};

/**
 * Desktop: fixed column on the left (lg and up).
 * Mobile: slide-in drawer controlled by `open` / `onClose`.
 */
const Sidebar = ({ open, onClose }) => {
    // Esc closes the drawer; the page behind does not scroll while it is open
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = previous;
        };
    }, [open, onClose]);

    return (
        <>
            <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-white dark:border-line-dark dark:bg-ink-950 lg:block">
                <SidebarContent />
            </aside>

            <AnimatePresence>
                {open && (
                    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
                        <motion.div
                            className="absolute inset-0 bg-ink-900/50 backdrop-blur-[2px]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                        />
                        <motion.aside
                            className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-white shadow-pop dark:bg-ink-950"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
                        >
                            <SidebarContent onClose={onClose} />
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Sidebar;
