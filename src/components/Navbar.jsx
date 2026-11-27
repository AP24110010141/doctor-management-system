import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
    const user = JSON.parse(localStorage.getItem("user"));
    const favorites = useSelector((state) => state.favorites) || [];

    return (
        <nav>
            <Link to="/" className="nav-brand">
                <span className="logo-icon">🩺</span>
                <span>DoctorCare</span>
            </Link>

            <Link to="/">Home</Link>

            <Link to="/doctors">Doctors</Link>

            <Link to="/favorites">
                Favorites <span className="nav-badge">{favorites.length}</span>
            </Link>

            {user ? (
                <>
                    <Link to="/add-doctor">+ Add Doctor</Link>
                    <span className="nav-user">👤 {user.name}</span>
                    <Link to="/logout">Logout</Link>
                </>
            ) : (
                <>
                    <Link to="/register" style={{ marginLeft: "auto" }}>Register</Link>
                    <Link to="/login">Login</Link>
                </>
            )}
        </nav>
    );
}

export default Navbar;
