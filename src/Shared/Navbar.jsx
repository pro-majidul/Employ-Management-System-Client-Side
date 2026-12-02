import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FiLogOut, FiMenu, FiX, FiGrid } from "react-icons/fi";
import { toast } from "react-toastify";
import useAuth from "../hooks/UseAuth";
import logo from '../assets/logo.png'
import ThemeToggle from "../component/ui/ThemeToggle";
import Button from "../component/ui/Button";
import Avatar from "../component/ui/Avatar";

// `auth: true` links are only shown to signed-in users (same rules as before)
const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/dashboard', label: 'Dashboard', auth: true },
    { to: '/allemployee', label: 'All employees', auth: true },
    { to: '/blogpage', label: 'Resources', auth: true },
    { to: '/aboutus', label: 'About' },
    { to: '/contactus', label: 'Contact' },
];

// Closes a popover on outside click or Escape
const useDismiss = (open, setOpen, ref) => {
    useEffect(() => {
        if (!open) return;
        const onPointer = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [open, setOpen, ref]);
};

const Navbar = () => {
    const { user, logoutUser } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)       // mobile menu
    const [accountOpen, setAccountOpen] = useState(false) // avatar dropdown
    const accountRef = useRef(null)
    const mobileRef = useRef(null)
    const { pathname } = useLocation()

    useDismiss(accountOpen, setAccountOpen, accountRef)
    useDismiss(menuOpen, setMenuOpen, mobileRef)

    // Close both menus whenever the page changes
    useEffect(() => {
        setMenuOpen(false)
        setAccountOpen(false)
    }, [pathname])

    const links = navItems.filter(item => !item.auth || user)

    const handleLogout = async () => {
        setAccountOpen(false)
        setMenuOpen(false)
        await logoutUser()
        toast.success('Signed out')
    }

    const desktopLink = ({ isActive }) =>
        `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
            ? 'text-brand-700 bg-brand-50 dark:bg-ink-800 dark:text-white'
            : 'text-ink-500 hover:text-ink-800 dark:text-ink-300 dark:hover:text-white'}`

    const mobileLink = ({ isActive }) =>
        `block rounded-lg px-3 py-2.5 text-base font-medium ${isActive
            ? 'bg-brand-50 text-brand-700 dark:bg-ink-800 dark:text-white'
            : 'text-ink-600 hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-ink-800'}`

    return (
        <header ref={mobileRef} className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white/90 backdrop-blur dark:border-line-dark dark:bg-ink-950/90">
            <nav aria-label="Main" className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-4 px-5 sm:px-8">
                {/* Logo */}
                <Link to='/' className="flex shrink-0 items-center gap-2.5 rounded-lg">
                    <img src={logo} alt="" className="h-8 w-8" />
                    <span className="font-display text-base font-bold sm:text-lg tracking-tight text-ink-800 dark:text-white">
                        Employee Management
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-1 lg:flex">
                    {links.map(item => (
                        <li key={item.to}>
                            <NavLink to={item.to} end={item.end} className={desktopLink}>{item.label}</NavLink>
                        </li>
                    ))}
                </ul>

                {/* Right side */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <ThemeToggle />

                    {user ? (
                        <div ref={accountRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setAccountOpen(!accountOpen)}
                                aria-haspopup="menu"
                                aria-expanded={accountOpen}
                                aria-label="Account menu"
                                className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-line transition hover:ring-ink-300 dark:ring-line-dark"
                            >
                                <Avatar src={user.photoURL} name={user.displayName} className="h-8 w-8 text-xs" />
                            </button>

                            {accountOpen && (
                                <div role="menu" className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-line bg-white shadow-pop dark:border-line-dark dark:bg-ink-900">
                                    <div className="border-b border-line px-4 py-3 dark:border-line-dark">
                                        <p className="truncate text-sm font-semibold text-ink-800 dark:text-white">{user.displayName || 'Signed in'}</p>
                                        <p className="truncate text-sm text-ink-400">{user.email}</p>
                                    </div>
                                    <div className="p-1.5">
                                        <Link role="menuitem" to='/dashboard' className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-600 hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-ink-800">
                                            <FiGrid className="h-4 w-4" /> Dashboard
                                        </Link>
                                        <button role="menuitem" type="button" onClick={handleLogout} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-ink-600 hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-ink-800">
                                            <FiLogOut className="h-4 w-4" /> Sign out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="hidden items-center gap-2 sm:flex">
                            <Button to='/signin' variant="ghost" size="sm">Sign in</Button>
                            <Button to='/signup' size="sm">Get started</Button>
                        </div>
                    )}

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800 lg:hidden"
                    >
                        {menuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu panel */}
            {menuOpen && (
                <div id="mobile-menu" className="border-t border-line bg-white px-5 pb-5 pt-3 dark:border-line-dark dark:bg-ink-950 lg:hidden">
                    <ul className="space-y-1">
                        {links.map(item => (
                            <li key={item.to}>
                                <NavLink to={item.to} end={item.end} className={mobileLink}>{item.label}</NavLink>
                            </li>
                        ))}
                    </ul>
                    {!user && (
                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 dark:border-line-dark">
                            <Button to='/signin' variant="secondary">Sign in</Button>
                            <Button to='/signup'>Get started</Button>
                        </div>
                    )}
                    {user && (
                        <button type="button" onClick={handleLogout} className="mt-4 flex w-full items-center gap-2.5 border-t border-line px-3 pt-4 text-base font-medium text-ink-600 dark:border-line-dark dark:text-ink-200">
                            <FiLogOut className="h-4 w-4" /> Sign out
                        </button>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
