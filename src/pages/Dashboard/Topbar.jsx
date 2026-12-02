/* eslint-disable react/prop-types */
import { Link, useLocation } from "react-router-dom";
import { FiChevronRight, FiMenu } from "react-icons/fi";
import useAuth from "../../hooks/UseAuth";
import ThemeToggle from "../../component/ui/ThemeToggle";
import Avatar from "../../component/ui/Avatar";
import { pageTitle } from "./dashboardNav";

/** Sticky bar above dashboard pages: menu button (mobile), breadcrumb, theme, avatar. */
const Topbar = ({ onMenu }) => {
    const { pathname } = useLocation();
    const { user } = useAuth();
    const title = pageTitle(pathname);
    const isOverview = pathname === '/dashboard' || pathname === '/dashboard/';

    return (
        <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur dark:border-line-dark dark:bg-ink-950/85">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-5 sm:px-8">
                <button
                    type="button"
                    onClick={onMenu}
                    aria-label="Open menu"
                    className="-ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800 lg:hidden"
                >
                    <FiMenu className="h-5 w-5" />
                </button>

                <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
                    <ol className="flex items-center gap-1.5 text-sm">
                        <li>
                            {isOverview ? (
                                <span aria-current="page" className="font-semibold text-ink-800 dark:text-white">Dashboard</span>
                            ) : (
                                <Link to="/dashboard" className="text-ink-400 transition-colors hover:text-ink-800 dark:hover:text-white">Dashboard</Link>
                            )}
                        </li>
                        {!isOverview && (
                            <>
                                <li aria-hidden="true"><FiChevronRight className="h-4 w-4 text-ink-300" /></li>
                                <li aria-current="page" className="truncate font-semibold text-ink-800 dark:text-white">{title}</li>
                            </>
                        )}
                    </ol>
                </nav>

                <ThemeToggle />
                <Avatar src={user?.photoURL} name={user?.displayName} className="h-9 w-9 text-xs" />
            </div>
        </header>
    );
};

export default Topbar;
