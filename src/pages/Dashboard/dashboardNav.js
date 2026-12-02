import {
    FiBarChart2, FiClipboard, FiCreditCard, FiFileText, FiUserCheck, FiUsers,
} from "react-icons/fi";

// Pages each role can open (same routes and role rules as the route guards)
export const navByRole = {
    admin: [
        { to: '/dashboard/all-employee-list', label: 'All employees', icon: FiUsers },
        { to: '/dashboard/payroll', label: 'Payroll', icon: FiCreditCard },
    ],
    HR: [
        { to: '/dashboard/employee-list', label: 'Employee list', icon: FiUserCheck },
        { to: '/dashboard/progress', label: 'Progress', icon: FiBarChart2 },
    ],
    Employee: [
        { to: '/dashboard/work-sheet', label: 'Work sheet', icon: FiClipboard },
        { to: '/dashboard/payment-history', label: 'Payment history', icon: FiFileText },
    ],
};

export const roleLabel = { admin: 'Admin', HR: 'HR', Employee: 'Employee' };
export const roleTone = { admin: 'neutral', HR: 'brand', Employee: 'amber' };

// Title shown in the top bar for each dashboard path
export const pageTitle = (pathname) => {
    if (pathname.startsWith('/dashboard/details/')) return 'Employee details';
    const all = Object.values(navByRole).flat();
    return all.find(item => item.to === pathname)?.label || 'Overview';
};
