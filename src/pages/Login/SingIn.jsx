import GoogleLogin from "../../Shared/GoogleLogin";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import useAuth from "../../hooks/UseAuth";
import { toast } from "react-toastify";
import usePublicAxios from "../../hooks/usePublicAxios";
import AuthLayout, { OrDivider } from "./AuthLayout";
import { Field, Input, PasswordInput } from "../../component/ui/Field";
import Button from "../../component/ui/Button";
import { authErrorMessage } from "../../Shared/authErrors";

const panelPoints = [
    { role: 'Employee', text: 'Log today’s hours and check your payment history.' },
    { role: 'HR', text: 'Verify employees, review progress and request pay.' },
    { role: 'Admin', text: 'Pay salaries and manage who has HR access.' },
];

const SingIn = () => {
    const { userSignIn, setLoading, loading } = useAuth()
    const location = useLocation();
    const navigate = useNavigate();
    const publicAxios = usePublicAxios()

    const redirect = location?.state?.from || '/';

    const handelLogin = async (e) => {
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;
        try {
            setLoading(true)

            // Fired employees are rejected by the server before signing in
            const res = await publicAxios.patch('/isFired', { email: email })
            if (res.data.modifiedCount > 0) {
                await userSignIn(email, password);
                toast.success('Signed in')
                navigate(redirect)
                // loading is cleared by the auth listener once the session is ready
            } else {
                setLoading(false)
                toast.error('We couldn’t sign you in with that email. Check it and try again.')
            }
        } catch (err) {
            setLoading(false)
            toast.error(authErrorMessage(err))
        }
    }

    return (
        <>
            <Helmet>
                <title>Employee Management || SignIn</title>
            </Helmet>
            <AuthLayout
                panelTitle="Your team’s hours and pay, right where you left them"
                panelPoints={panelPoints}
                title="Sign in"
                subtitle="Use the email and password you registered with."
                footer={
                    <>
                        Don’t have an account?{' '}
                        <Link to='/signup' state={location.state} className="font-semibold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300">
                            Create one
                        </Link>
                    </>
                }
            >
                <form onSubmit={handelLogin} className="space-y-5">
                    <Field id="email" label="Email">
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            autoComplete='username'
                            placeholder="you@company.com"
                            required
                        />
                    </Field>
                    <Field id="password" label="Password">
                        <PasswordInput
                            id="password"
                            name="password"
                            autoComplete='current-password'
                            placeholder="Your password"
                            required
                        />
                    </Field>
                    <Button type="submit" size="lg" block loading={loading} className="!mt-7">
                        Sign in
                    </Button>
                </form>

                <OrDivider />
                <GoogleLogin></GoogleLogin>
            </AuthLayout>
        </>
    );
};

export default SingIn;
