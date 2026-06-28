import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/myProperties.css";

function MyProperties() {

  const [properties, setProperties] = useState([]);
  const [user, setUser] = useState(null);
const fetchUser = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await API.get("/auth/me", {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log(res.data);

    setUser(res.data.user || res.data);
  } catch (err) {
    console.log(err);
  }
};
  const fetchProperties = async () => {

    const token = localStorage.getItem("token");

    const res = await API.get("/properties/my-properties", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setProperties(res.data);
  };

  useEffect(() => {
    fetchProperties();
    fetchUser();
  }, []);

  const handleDelete = async (id) => {

    const token = localStorage.getItem("token");

    await API.delete(`/properties/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    alert("Property deleted");

    fetchProperties();
  };

  return (

    <div className="my-properties-container">
    <h3 align="center">
  Welcome, {user?.name || user?.username || "User"} 👋
</h3>
      <h2 align="center">My Properties</h2>

      <div className="my-properties-grid">

        {properties.map((property) => (

          <div key={property._id} className="my-property-card">

            <img
              src={`http://localhost:5000/uploads/${property.image}`}
              alt="property"
              className="my-property-image"
            />

            <div className="my-property-content">

              <div className="my-property-title">
                {property.title}
              </div>

              <div className="my-property-location">
                📍 {property.location}
              </div>

              <div className="my-property-price">
  {property.isSold ? (
    <span style={{ color: "red", fontWeight: "bold" }}>
      This flat is already sold
    </span>
  ) : (
    <>₹ {property.price}</>
  )}
</div>

              <div className="action-buttons">

                <Link to={`/property/${property._id}`}>
                  <button className="view-btn">
                    View Details
                  </button>
                </Link>

                 <Link to={`/edit-property/${property._id}`}>
    <button className="edit-btn">Edit</button>
  </Link>

                <button
                  onClick={() => handleDelete(property._id)}
                  className="delete-btn"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default MyProperties;