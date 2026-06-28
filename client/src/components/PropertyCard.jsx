import { Link } from "react-router-dom";

function PropertyCard({ property }) {

  return (

    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      overflow: "hidden",
      width: "300px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>

     <img
  src={`http://localhost:5000/uploads/${property.image}`}
  alt="property"
  style={{
    width:"100%",
    height:"200px",
    objectFit:"cover"
  }}
/>

      <div style={{ padding: "15px" }}>

        <h3>{property.title}</h3>

        <p>📍 {property.location}</p>

        <h4>₹ {property.price}</h4>

        <Link to={`/property/${property._id}`}>
          <button style={{ marginTop: "10px", padding: "8px 12px" }}>
            View Details
          </button>
        </Link>

      </div>

    </div>

  );
}

export default PropertyCard;