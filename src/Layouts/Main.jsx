import { Outlet, ScrollRestoration } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "../Shared/Navbar";
import Footer from "../Shared/Footer";

const Main = () => {
    return (
        <div className="flex min-h-screen flex-col">
            {/* Default title; pages override it with their own <Helmet> */}
            <Helmet>
                <title>Employee Management</title>
            </Helmet>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-700"
            >
                Skip to content
            </a>
            <Navbar></Navbar>

            {/* pt-16 = navbar height, applied once here instead of on every page */}
            <main id="main" className="flex-1 pt-16">
                <Outlet></Outlet>
            </main>

            <Footer></Footer>

            {/* New pages open at the top; /#section links scroll to the section */}
            <ScrollRestoration />

        </div>
    );
};

export default Main;
