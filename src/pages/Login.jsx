import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const cleanEmail = email.trim();
        const cleanPassword = password.trim();

        try {
            // Fetch user matching the email
            const response = await api.get(`/users?email=${encodeURIComponent(cleanEmail)}`);

            // Find matching user (handles case-insensitive email & exact password comparison)
            const matchedUser = response.data.find(
                (user) =>
                    user.email.trim().toLowerCase() === cleanEmail.toLowerCase() &&
                    String(user.password).trim() === cleanPassword
            );

            if (!matchedUser) {
                setError("Invalid email or password.");
                return;
            }

            // Store logged-in user in localStorage
            localStorage.setItem("user", JSON.stringify(matchedUser));

            // Navigate to home and refresh so Navbar reflects logged-in state
            navigate("/");
            window.location.href = "/";

        } catch (err) {
            console.error("Login request error:", err);
            setError("Login failed. Please check your connection and try again.");
        }
    }

    return (
        <div className="form-container">
            <h1>Login</h1>

            {error && <p className="auth-error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>
            </form>

            <p className="auth-link">
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}

export default Login;
