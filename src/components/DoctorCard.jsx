import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";

function DoctorCard({ doctor, onDelete }) {
    const dispatch = useDispatch();

    return (
        <div className="card">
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

                <Link to={`/edit-doctor/${doctor.id}`} className="edit-btn">
                    ✏️ Edit Profile
                </Link>

                <button className="delete-btn" onClick={() => onDelete(doctor.id)}>
                    🗑️ Delete Doctor
                </button>

                <button
                    className="favorite-btn"
                    onClick={() => dispatch(addFavorite(doctor))}
                >
                    ❤️ Add to Favorites
                </button>
            </div>
        </div>
    );
}

export default DoctorCard;
