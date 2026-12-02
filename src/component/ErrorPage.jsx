import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Stagger, StaggerItem } from './ui/Motion';
import Button from './ui/Button';
import ThemeToggle from './ui/ThemeToggle';
import logo from '../assets/logo.png';

// Shown for unknown URLs (404) and for unexpected errors while rendering a page
const ErrorPage = () => {
    const error = useRouteError();
    const notFound = !error || (isRouteErrorResponse(error) && error.status === 404);

    const code = notFound ? '404' : isRouteErrorResponse(error) ? String(error.status) : 'Error';
    const title = notFound ? 'This page doesn’t exist' : 'Something went wrong on this page';
    const message = notFound
        ? 'The link may be broken, or the page may have moved. Check the address or go back to the home page.'
        : 'Reload the page to try again. If it keeps happening, contact us and tell us what you were doing.';

    return (
        <div className="flex min-h-screen flex-col">
            <Helmet>
                <title>{`Employee Management || ${notFound ? 'Page not found' : 'Error'}`}</title>
            </Helmet>
            <header className="mx-auto flex h-16 w-full max-w-content items-center justify-between px-5 sm:px-8">
                <Link to="/" className="flex items-center gap-2.5 rounded-lg">
                    <img src={logo} alt="" className="h-8 w-8" />
                    <span className="font-display text-lg font-bold text-ink-800 dark:text-white">Employee Management</span>
                </Link>
                <ThemeToggle />
            </header>

            <main className="flex flex-1 items-center px-5 pb-24 sm:px-8">
                <Stagger onMount stagger={0.1} className="mx-auto max-w-xl text-center">
                    <StaggerItem
                        as="p"
                        aria-hidden="true"
                        className="num select-none font-display text-[7rem] font-extrabold leading-none tracking-tighter text-brand-100 dark:text-ink-800 sm:text-[9rem]"
                    >
                        {code}
                    </StaggerItem>
                    <StaggerItem as="h1" className="-mt-4 text-3xl font-bold sm:text-4xl">{title}</StaggerItem>
                    <StaggerItem as="p" className="mt-4 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{message}</StaggerItem>
                    <StaggerItem className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <Button to="/" size="lg">Go to the home page</Button>
                        <Button to="/contactus" variant="secondary" size="lg">Contact us</Button>
                    </StaggerItem>
                </Stagger>
            </main>
        </div>
    );
};

export default ErrorPage;
