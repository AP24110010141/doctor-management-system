import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
    const favorites = useSelector((state) => state.favorites) || [];
    const dispatch = useDispatch();

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1>My Favorite Doctors</h1>
                    <p className="page-header-subtitle">Your saved and trusted healthcare professionals</p>
                </div>
                <Link to="/doctors" className="btn-secondary">
                    ← Browse More Doctors
                </Link>
            </div>

            {favorites.length === 0 ? (
                <div className="no-favorites">
                    <p style={{ fontSize: "2rem", marginBottom: "12px" }}>🩺</p>
                    <h3 style={{ marginBottom: "8px", color: "var(--brand-burgundy)" }}>No Favorites Saved Yet</h3>
                    <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
                        Explore our doctors list and click "❤️ Add to Favorites" to save profiles here.
                    </p>
                    <Link to="/doctors" className="btn-primary">
                        Browse Doctors Now
                    </Link>
                </div>
            ) : (
                <div className="doctors">
                    {favorites.map((doctor) => (
                        <div key={doctor.id} className="card">
                            <div className="card-img-wrapper">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                />
                                <span className="card-badge">{doctor.experience} Yrs Exp</span>
                            </div>

                            <div className="card-content">
                                <h3>{doctor.name}</h3>
                                <span className="card-spec">{doctor.specialization}</span>
                                <p>{doctor.description}</p>
                            </div>

                            <div className="card-actions">
                                <Link to={`/doctors/${doctor.id}`}>
                                    👁️ View Details
                                </Link>

                                <button
                                    className="remove-btn"
                                    onClick={() => dispatch(removeFavorite(doctor.id))}
                                >
                                    ❌ Remove from Favorites
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;
