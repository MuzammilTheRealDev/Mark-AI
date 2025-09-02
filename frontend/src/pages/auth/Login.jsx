import { Link, useNavigate } from "react-router-dom";
import { MdLightMode, MdOutlineDarkMode } from "react-icons/md";
import { useTheme } from "../../hooks/useTheme";
import { useDispatch } from "react-redux";
import { loginUser } from "../../features/auth/AuthActions";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

const Login = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const { theme, toggleTheme } = useTheme();
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const onSubmission = async (data) => {
        try {
            await dispatch(loginUser(data)).unwrap()
            navigate('/')
            reset()
            toast.success("Login successful!")
        } catch (error) {
            console.log("Login failed: ", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-lightBg dark:bg-darkBg text-lightText dark:text-darkText px-4">
            <div className="relative w-full max-w-md app-panel p-8 soft-shadow">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle Theme"
                    className="absolute top-4 right-4 text-2xl p-2 rounded-full bg-[var(--bg-panel)] hover:opacity-90 transition"
                >
                    {theme === "dark" ? <MdLightMode /> : <MdOutlineDarkMode />}
                </button>

                <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] text-center mb-6">Welcome Back</h1>

                <form onSubmit={handleSubmit(onSubmission)} className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">Email</label>
                        <input
                            type="email"
                            {...register("email", { required: "Enter your email" })}
                            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] text-[var(--text)] px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                            placeholder="you@example.com"
                        />
                        {errors.email && (
                            <p className="text-red-500 mt-1 text-sm">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password</label>
                        <input
                            type="password"
                            {...register("password", { required: "Enter your password" })}
                            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] text-[var(--text)] px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="text-red-500 mt-1 text-sm">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="w-full py-2 rounded-full btn-accent">
                        Login
                    </button>
                </form>

                <p className="mt-6 text-center text-sm">
                    Don’t have an account?{' '}
                    <Link to="/register" className="text-[var(--text)] hover:underline font-medium">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;