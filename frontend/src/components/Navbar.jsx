import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { MdLightMode, MdOutlineDarkMode } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { HiMenuAlt2 } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, logoutUser } from "../features/auth/AuthActions";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap()
            navigate('/login')
        } catch (error) {
            console.log("Logout failed: ", error);
        }
    }

    const { currentUser } = useSelector((state) => state.user)

    useEffect(() => {
        dispatch(fetchCurrentUser())
    }, [dispatch])
    const fullName = currentUser?.fullName
    const userName = currentUser ? `${fullName?.firstName} ${fullName?.lastName}` : 'Guest';

    return (
        <nav className="app-navbar">
            <div className="flex items-center gap-3">
                <button onClick={toggleSidebar} className="text-2xl cursor-pointer" aria-label="Toggle Sidebar">
                    <HiMenuAlt2 />
                </button>
                <div className="brand">Mark AI</div>
            </div>

            <div className="flex items-center gap-4">
                <button onClick={toggleTheme} className="text-2xl transition duration-300 cursor-pointer" aria-label="Toggle Theme">
                    {theme === "dark" ? <MdLightMode /> : <MdOutlineDarkMode />}
                </button>

                {currentUser ? (
                    <div className="relative">
                        <button onClick={() => setOpen(!open)} className="btn-profile cursor-pointer">
                            <BiUser size={18} />
                        </button>
                        {open && (
                            <div className="absolute right-0 mt-2 w-44 glass p-3 cursor-pointer">
                                <p className="px-1 py-1 text-sm">{userName}</p>
                                <button onClick={handleLogout} className="w-full text-left px-2 py-1 hover:bg-[rgba(255,255,255,0.02)] rounded cursor-pointer">Logout</button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="space-x-4">
                        <Link to={'/login'}>Login</Link>
                        <Link to={'/register'}>Register</Link>
                    </div>
                )}

            </div>
        </nav>
    );
};

export default Navbar;
