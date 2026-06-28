import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/propertyList.css";

function PropertyList() {

  const [properties, setProperties] = useState([]);

  useEffect(() => {

    const fetchProperties = async () => {

      try {

        const res = await API.get("/properties");

        setProperties(res.data);

      } catch (error) {
        console.log(error);
      }

    };

    fetchProperties();

  }, []);

  return (

    <div className="property-list-container">

      <h2 align="center">Available Properties</h2>

      <div className="property-grid">

        {properties.map((property) => (

          <div key={property._id} className="property-card">

            {/* Property Image */}

            <img
              src={`http://localhost:5000/uploads/${property.image}`}
              alt="property"
              className="property-image"
            />

            <div className="property-content">

              <div className="property-title">
                {property.title}
              </div>

              <div className="property-location">
                📍 {property.location}
              </div>

              <div className="property-price">
  {property.isSold ? (
    <span style={{ color: "red", fontWeight: "bold" }}>
      Property is already sold
    </span>
  ) : (
    <>₹ {property.price}</>
  )}
</div>

              {!property.isSold ? (
  <Link to={`/property/${property._id}`}>
    <button className="view-btn">
      View Details
    </button>
  </Link>
) : (
  <button className="view-btn" disabled>
    Sold Out
  </button>
)}

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default PropertyList;