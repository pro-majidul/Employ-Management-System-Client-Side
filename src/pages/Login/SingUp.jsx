import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { Helmet } from "react-helmet-async";
import axios from "axios";
import { toast } from "react-toastify";
import { FiCamera } from "react-icons/fi";
import GoogleLogin from "../../Shared/GoogleLogin";
import useAuth from "../../hooks/UseAuth";
import usePublicAxios from "../../hooks/usePublicAxios";
import AuthLayout, { OrDivider } from "./AuthLayout";
import { Field, Input, PasswordInput } from "../../component/ui/Field";
import Button from "../../component/ui/Button";
import { authErrorMessage } from "../../Shared/authErrors";

const panelPoints = [
    { role: 'Employee', text: 'Register as an employee to log your hours and see every salary payment.' },
    { role: 'HR', text: 'Register as HR to verify your team and request their pay.' },
    { role: 'Admin', text: 'Admins are set up by your organization and pay approved salaries.' },
];

const roles = [
    { value: 'Employee', description: 'Log hours, see payments' },
    { value: 'HR', description: 'Verify staff, request pay' },
];

const PASSWORD_HINT = 'At least 6 characters, with one capital letter and one special character.';

const SingUp = () => {
    const [loading, setLoading] = useState(false)
    const { setUser, userProfileUpdate, UserSignUp, setLoading: setAuthLoading } = useAuth();
    const publicAxios = usePublicAxios()
    const navigate = useNavigate()
    const location = useLocation();
    const redirect = location?.state?.from || '/';

    const { register, handleSubmit, watch, formState: { errors }, } = useForm({
        defaultValues: { role: 'Employee' },
    })

    // Live preview of the chosen profile photo
    const photoFiles = watch('photo')
    const photoFile = photoFiles?.[0]
    const photoPreview = useMemo(() => (photoFile ? URL.createObjectURL(photoFile) : null), [photoFile])
    useEffect(() => () => { if (photoPreview) URL.revokeObjectURL(photoPreview) }, [photoPreview])

    const onSubmit = async (data) => {
        const salary = parseInt(data.salary);
        if (salary < 0) {
            return toast.error('Enter a salary of 0 or more.')
        }
        const imagefile = { image: data.photo[0] }
        setLoading(true)
        try {
            const res = await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Image_key}`, imagefile, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            const photo = res.data.data.url;

            const result = await UserSignUp(data?.email, data?.password);
            await userProfileUpdate(data?.name, photo);

            const userInfo = {
                name: data.name,
                email: data.email,
                role: data.role,
                bankAccountNo: parseInt(data.bankAccountNo),
                salary: parseInt(data.salary),
                designation: data.designation,
                image: photo
            }

            await publicAxios.post('/users', userInfo)
            setUser(result.user)
            navigate(redirect)
            toast.success('Account created')
        } catch (err) {
            // Clear both spinners so the form can be submitted again
            setLoading(false)
            setAuthLoading(false)
            toast.error(authErrorMessage(err))
        }
    }

    return (
        <>
            <Helmet>
                <title>Employee Management || SignUp</title>
            </Helmet>
            <AuthLayout
                panelTitle="One account for your hours, your team and your pay"
                panelPoints={panelPoints}
                title="Create your account"
                subtitle="It takes about two minutes. You can sign in straight away."
                footer={
                    <>
                        Already have an account?{' '}
                        <Link to='/signin' state={location.state} className="font-semibold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300">
                            Sign in
                        </Link>
                    </>
                }
            >
                <GoogleLogin></GoogleLogin>
                <OrDivider />

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-10" noValidate>
                    {/* Account */}
                    <fieldset className="space-y-5">
                        <legend className="mb-5 font-display text-lg font-bold text-ink-800 dark:text-white">Your account</legend>

                        {/* Photo with preview */}
                        <div className="flex items-center gap-5">
                            <label
                                htmlFor="photo"
                                className="group relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-line bg-ink-50 text-ink-400 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-line-dark dark:bg-ink-800"
                            >
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Selected profile photo" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                ) : (
                                    <FiCamera className="h-6 w-6" aria-hidden="true" />
                                )}
                            </label>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-ink-700 dark:text-ink-200">Profile photo</p>
                                {/* Native input is visually hidden; the label below acts as its button */}
                                <input
                                    type="file"
                                    id="photo"
                                    {...register("photo", { required: 'Add a profile photo.' })}
                                    accept="image/*"
                                    aria-invalid={errors.photo ? 'true' : 'false'}
                                    className="peer sr-only"
                                />
                                <label
                                    htmlFor="photo"
                                    className="mt-1.5 inline-flex cursor-pointer items-center rounded-lg bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-100 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 dark:bg-ink-800 dark:text-brand-200 dark:hover:bg-ink-700"
                                >
                                    {photoFile ? 'Change photo' : 'Choose photo'}
                                </label>
                                <p className="mt-1.5 truncate text-sm text-ink-400">
                                    {photoFile ? photoFile.name : 'JPG or PNG, square works best'}
                                </p>
                                {errors.photo && <p role="alert" className="mt-1.5 text-sm text-danger-600 dark:text-red-400">{errors.photo.message}</p>}
                            </div>
                        </div>

                        <Field id="name" label="Full name" error={errors.name?.message}>
                            <Input
                                id="name"
                                type="text"
                                autoComplete="name"
                                placeholder="e.g. Nadia Islam"
                                aria-invalid={errors.name ? 'true' : 'false'}
                                {...register("name", { required: 'Enter your name.' })}
                            />
                        </Field>
                        <Field id="email" label="Email" error={errors.email?.message}>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="username"
                                placeholder="you@company.com"
                                aria-invalid={errors.email ? 'true' : 'false'}
                                {...register("email", {
                                    required: 'Enter your email.',
                                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' },
                                })}
                            />
                        </Field>
                        <Field id="password" label="Password" hint={PASSWORD_HINT} error={errors.password?.message}>
                            <PasswordInput
                                id="password"
                                autoComplete="new-password"
                                placeholder="Create a password"
                                aria-invalid={errors.password ? 'true' : 'false'}
                                {...register("password", {
                                    required: "Enter a password.",
                                    validate: {
                                        minLength: value =>
                                            value.length >= 6 || "Use at least 6 characters.",
                                        hasUppercase: value =>
                                            /[A-Z]/.test(value) || "Add at least one capital letter.",
                                        hasSpecialChar: value =>
                                            /[!@#$%^&*(),.?":{}|<>]/.test(value) || "Add at least one special character, like ! or @.",
                                    }
                                })}
                            />
                        </Field>
                    </fieldset>

                    {/* Job */}
                    <fieldset className="space-y-5">
                        <legend className="mb-5 font-display text-lg font-bold text-ink-800 dark:text-white">Your job</legend>

                        <div>
                            <p id="role-label" className="mb-1.5 text-sm font-medium text-ink-700 dark:text-ink-200">Role</p>
                            <div role="radiogroup" aria-labelledby="role-label" className="grid grid-cols-2 gap-3">
                                {roles.map(role => (
                                    <label
                                        key={role.value}
                                        className="cursor-pointer rounded-xl border border-line p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-300 hover:shadow-[0_10px_24px_-16px_rgba(23,33,58,0.4)] has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500 dark:border-line-dark dark:hover:border-ink-500 dark:has-[:checked]:border-brand-300 dark:has-[:checked]:bg-brand-900/40"
                                    >
                                        <input type="radio" value={role.value} className="sr-only" {...register("role", { required: true })} />
                                        <span className="block font-semibold text-ink-800 dark:text-white">{role.value}</span>
                                        <span className="mt-0.5 block text-sm text-ink-500 dark:text-ink-300">{role.description}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <Field id="designation" label="Job title" error={errors.designation?.message}>
                            <Input
                                id="designation"
                                type="text"
                                placeholder="e.g. Sales Assistant, Digital Marketer"
                                aria-invalid={errors.designation ? 'true' : 'false'}
                                {...register("designation", { required: 'Enter your job title.' })}
                            />
                        </Field>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field id="salary" label="Monthly salary (USD)" error={errors.salary?.message}>
                                <Input
                                    id="salary"
                                    type="number"
                                    min="0"
                                    inputMode="numeric"
                                    placeholder="e.g. 5000"
                                    aria-invalid={errors.salary ? 'true' : 'false'}
                                    {...register("salary", {
                                        required: 'Enter your salary.',
                                        min: { value: 0, message: 'Enter a salary of 0 or more.' },
                                    })}
                                />
                            </Field>
                            <Field id="bankAccountNo" label="Bank account number" error={errors.bankAccountNo?.message}>
                                <Input
                                    id="bankAccountNo"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="off"
                                    placeholder="Digits only"
                                    aria-invalid={errors.bankAccountNo ? 'true' : 'false'}
                                    {...register("bankAccountNo", {
                                        required: 'Enter your bank account number.',
                                        pattern: { value: /^\d+$/, message: 'Use digits only.' },
                                    })}
                                />
                            </Field>
                        </div>
                    </fieldset>

                    <Button type="submit" size="lg" block loading={loading}>
                        Create account
                    </Button>
                </form>
            </AuthLayout>
        </>
    );
};

export default SingUp;
