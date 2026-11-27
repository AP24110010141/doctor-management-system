import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home">

            {/* Hero Section */}
            <div className="hero">

                <div className="hero-text">
                    <span className="hero-pill">✨ Premium Healthcare Portal</span>

                    <h1>
                        Caring for Your Health With <span className="highlight">Compassion</span> & Expertise
                    </h1>

                    <p>
                        Discover qualified medical specialists, schedule appointments, and manage your trusted doctor network all in one unified, elegant place.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/doctors" className="btn-primary">
                            🩺 View Doctors
                        </Link>

                        <Link to="/add-doctor" className="btn-secondary">
                            + Add Doctor
                        </Link>
                    </div>
                </div>

                <div className="hero-image">
                    <div className="hero-image-wrapper">
                        <img
                            src="/images/doctor2.jpeg"
                            alt="Senior Doctor"
                        />
                        <div className="hero-floating-stat">
                            <span className="stat-icon">🏥</span>
                            <div className="stat-text">
                                <h4>Expert Doctors</h4>
                                <p>Verified Specialists</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Section Heading */}
            <div className="section-header">
                <h2>Why Choose Our Healthcare Platform?</h2>
                <p>Designed with care to bring doctors and patients closer together seamlessly.</p>
            </div>

            {/* Features Section */}
            <div className="features">

                <div className="feature-card">
                    <span className="feature-icon">🔍</span>
                    <h3>Find Top Doctors</h3>
                    <p>Search and filter doctors by medical specializations and years of proven clinical practice.</p>
                </div>

                <div className="feature-card">
                    <span className="feature-icon">🩺</span>
                    <h3>Explore Specializations</h3>
                    <p>Browse through cardiology, dermatology, neurology, pediatrics, orthopedics and more.</p>
                </div>

                <div className="feature-card">
                    <span className="feature-icon">💖</span>
                    <h3>Save Favorites</h3>
                    <p>Keep your favorite doctor profiles at your fingertips with persistent Redux Favorites storage.</p>
                </div>

            </div>

            {/* Footer */}
            <footer className="footer">
                <p>© 2026 DoctorCare Management System · Elegant Healthcare Experience</p>
            </footer>

        </div>
    );
}

export default Home;
