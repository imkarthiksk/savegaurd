import { Link, useNavigate } from "react-router-dom"

function Navbar() {

    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    const logout = () => {
        localStorage.removeItem("token")
        navigate("/")
        window.location.reload()
    }

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">

            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    SaveGuard
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        {/* Home button always visible */}
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        {/* Show Dashboard only if logged in */}
                        {token && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/dashboard">
                                    Dashboard
                                </Link>
                            </li>
                        )}

                        {/* Logout if logged in */}
                        {token ? (
                            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                <button
                                    onClick={logout}
                                    className="btn btn-outline-light btn-sm">
                                    Logout
                                </button>
                            </li>
                        ) : (

                            /* Login if not logged in */
                            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                                <Link
                                    to="/login"
                                    className="btn btn-outline-light btn-sm">
                                    Login
                                </Link>
                            </li>

                        )}

                    </ul>

                </div>

            </div>

        </nav>

    )
}

export default Navbar