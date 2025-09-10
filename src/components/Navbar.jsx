import { Search, User, Home, Radio, Compass } from "lucide-react";
import { useContext } from "react";
import { SesionContext } from "../repositories/context/SesionContext";
import { useNavigate } from "react-router";
import { AuthContext } from "../repositories/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../repositories/firebase/config";
import { Link } from "react-router";

export const Navbar = () => {
    const { setView } = useContext(SesionContext);
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const handleLogout = async () => {
        await signOut(auth);
        navigate("/sesion")
    }
    return (
        <div>
            <nav className=" navbar navbar-expand-lg navbar-dark bg-dark    ">

                <a className="navbar-brand text-danger fw-bold" href="/">
                    Todo List
                </a>


                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#deezerNavbar"
                    aria-controls="deezerNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse" id="deezerNavbar">

                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link d-flex align-items-center" href="/">
                                <Home size={18} className="me-1" /> Inicio
                            </a>
                        </li>

                    </ul>



                    <div className="d-flex align-items-center gap-2">
                        <div className="collapse navbar-collapse" id="navbarTodo">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                
                                {user ? (
                                    <li className="nav-item">
                                        <a onClick={handleLogout} className="nav-link cursor-pointer">
                                            Cerrar Sesión
                                        </a>
                                    </li>
                                ) : (
                                    <>
                                        <li className="nav-item">
                                            <a
                                                onClick={() => {
                                                    setView("register");
                                                    navigate("/sesion");
                                                }}
                                                className="nav-link cursor-pointer"
                                            >
                                                Regístrate
                                            </a>
                                        </li>
                                        <li className="nav-item">
                                            <a
                                                onClick={() => {
                                                    setView("login");
                                                    navigate("/sesion");
                                                }}
                                                className="nav-link cursor-pointer"
                                            >
                                                Iniciar Sesión
                                            </a>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>

                        <User size={22} className="ms-2 text-white" />
                    </div>
                </div>
            </nav>
        </div>
    )
}
