import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { createContext, useCallback, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ConfigProvider, theme } from "antd";
import Sidebar from "./leftside/Sidebar";
import Topbar from "./Topbar";
import useAuth from "../../hooks/UseAuth";

// eslint-disable-next-line react-refresh/only-export-components
export const taskContext = createContext(null)

const Dashboard = () => {
    const [workseetUpdate, setWorkseetUpdate] = useState(false)
    const [navOpen, setNavOpen] = useState(false)
    const { darkMode } = useAuth()
    const { pathname } = useLocation()

    const closeNav = useCallback(() => setNavOpen(false), [])

    // Close the mobile drawer after navigating
    useEffect(() => { setNavOpen(false) }, [pathname])

    // Ant Design components (calendar, modals) follow the site's colours and theme
    const antTheme = {
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
            colorPrimary: darkMode ? '#6474DA' : '#3445C4',
            fontFamily: 'Figtree, ui-sans-serif, system-ui, sans-serif',
            borderRadius: 8,
            ...(darkMode ? { colorBgContainer: '#111A2E', colorBgElevated: '#17213A', colorBorder: '#26314B', colorBorderSecondary: '#26314B' } : {}),
        },
    }

    return (
        <ConfigProvider theme={antTheme}>
            <Helmet>
                <title>Employee Management || Dashboard</title>
            </Helmet>
            <div className="min-h-screen">
                <Sidebar open={navOpen} onClose={closeNav} />

                <div className="lg:pl-64">
                    <Topbar onMenu={() => setNavOpen(true)} />
                    <main id="main" className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-10">
                        <taskContext.Provider value={{ workseetUpdate, setWorkseetUpdate }}>
                            <Outlet></Outlet>
                        </taskContext.Provider>
                    </main>
                </div>
            </div>
            <ScrollRestoration />
        </ConfigProvider>
    );
};

export default Dashboard;
