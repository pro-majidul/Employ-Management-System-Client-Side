import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import useAuth from '../hooks/UseAuth';
import usePublicAxios from '../hooks/usePublicAxios';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../component/ui/Button';
import { authErrorMessage } from './authErrors';

const GoogleLogin = () => {
    const { googleLogin, setUser, logoutUser, setLoading } = useAuth()
    const [busy, setBusy] = useState(false)
    const publicAxios = usePublicAxios()
    const location = useLocation();
    const navigate = useNavigate();
    const redirect = location?.state?.from || '/';

    const handelGoogleLogin = async () => {
        setLoading(true)
        setBusy(true)
        try {
            const result = await googleLogin()
            setUser(result.user)
            navigate(redirect)
            // New Google users start as employees with generated placeholder details
            const userInfo = {
                name: result.user.displayName,
                email: result.user.email,
                role: 'Employee',
                bankAccountNo: Math.floor(Math.random() * 9000000000) + 1000000000,
                salary: Math.floor(Math.random() * 5000) + 5000,
                designation: 'Employee',
                image: result.user.photoURL,
            }

            await publicAxios.put('/users', userInfo);
            toast.success('Signed in with Google')
        } catch (err) {
            if (err.status === 404) {
                logoutUser()
                setUser(null)
            }
            toast.error(authErrorMessage(err))
        } finally {
            setLoading(false)
            setBusy(false)
        }
    }

    return (
        <Button
            onClick={handelGoogleLogin}
            variant="secondary"
            size="lg"
            block
            disabled={busy}
        >
            <FcGoogle className="h-5 w-5" aria-hidden="true" />
            Continue with Google
        </Button>
    );
};

export default GoogleLogin;
