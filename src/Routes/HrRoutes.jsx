/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";
import useRole from "../hooks/useRole";
import Spineer from "../Shared/Spineer";

// Only the HR role can open these pages; everyone else goes back to the overview
const HrRoutes = ({ children }) => {
    const [role, isLoading] = useRole()
    if (isLoading) return <Spineer fullScreen={false}></Spineer>
    if (role === 'HR') return children
    return <Navigate to='/dashboard' replace />
    
};

export default HrRoutes;
