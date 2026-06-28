import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import API from "../services/api";
import Chat from "./Chat";
import "../styles/propertyDetails.css";

function PropertyDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [coords, setCoords] = useState(null);
  const [nearby, setNearby] = useState([]);
  const [predictedPrice, setPredictedPrice] = useState("");
  const [wishlisted, setWishlisted] = useState(false);
const [requested, setRequested] = useState(false);
const [message, setMessage] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [chatUserId, setChatUserId] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {

    const fetchProperty = async () => {

      const res = await API.get(`/properties/${id}`);
      setProperty(res.data);

      const geo = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${res.data.location}&format=json&limit=1`
      );

      const geoData = await geo.json();

      if (geoData.length > 0) {
        const lat = parseFloat(geoData[0].lat);
        const lon = parseFloat(geoData[0].lon);

        setCoords([lat, lon]);
        fetchNearby(lat, lon);
      }
    };

    fetchProperty();

  }, [id]);

  useEffect(() => {
  if (property) {
    const ownerId =
      typeof property.owner === "object"
        ? property.owner._id
        : property.owner;

    setChatUserId(ownerId);
  }
}, [property]);

 const handlePredictPrice = async () => {

  if (!form.bedrooms || !form.bathrooms || !form.area) {
    alert("Enter bedrooms, bathrooms and area first");
    return;
  }

  try {
    const res = await API.post("/predict-price", {
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms,
      area: form.area
    });

    setPredictedPrice(res.data.predictedPrice);

  } catch (err) {
    alert("Prediction failed");
  }
};

  // ✅ FETCH NEARBY
   const fetchNearby = async (lat, lon) => {

    const query = `
    [out:json];
    (
      node(around:10000,${lat},${lon})["amenity"="school"];
      node(around:10000,${lat},${lon})["amenity"="college"];
      node(around:10000,${lat},${lon})["amenity"="university"];
      node(around:10000,${lat},${lon})["amenity"="hospital"];
      node(around:10000,${lat},${lon})["amenity"="clinic"];
      node(around:10000,${lat},${lon})["amenity"="bank"];
      node(around:10000,${lat},${lon})["amenity"="pharmacy"];
      node(around:10000,${lat},${lon})["amenity"="restaurant"];
      node(around:10000,${lat},${lon})["aeroway"="aerodrome"];
      node(around:10000,${lat},${lon})["railway"="station"];
      node(around:10000,${lat},${lon})["amenity"="bus_station"];
    );
    out;
    `;

    

    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: query
    });

    const data = await res.json();
    setNearby(data.elements);
  };

  // ✅ WISHLIST
const handleWishlist = async () => {
  try {
    const token = localStorage.getItem("token");

    await API.post(
      "/wishlist",
      { propertyId: property._id },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setWishlisted(true);
    setMessage("Property added to wishlist ❤️");

  } catch (error) {

    // ✅ CHECK BACKEND MESSAGE
    if (
      error.response?.data?.message?.toLowerCase().includes("already")
    ) {
      setWishlisted(true); // keep button disabled
      setMessage("Already added to wishlist ❤️");
    } else {
      setMessage("Error adding to wishlist");
    }

  }
};

  // ✅ PURCHASE REQUEST (FIXED TOKEN)
  const handlePurchaseRequest = async () => {
  try {
    const token = localStorage.getItem("token");

    await API.post(
      "/purchase",
      { propertyId: property._id },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setRequested(true); // ✅ change button state
    setMessage("Purchase request sent ✅");

  } catch (error) {
    setMessage(error.response?.data?.message || "Request failed");
  }
};

  // ✅ OPEN CHAT
  const handleChat = () => {
    const ownerId = property.owner?._id || property.owner;
    setChatUserId(ownerId);
    setShowChat(true);
  };

  if (!property) return <p>Loading...</p>;

  const ownerId = property.owner?._id || property.owner;
  const isOwner = ownerId?.toString() === userId?.toString();
  const ownerName = property.owner?.name || "Owner";
  const getDistance = (lat1, lon1, lat2, lon2) => {

  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return (R * c).toFixed(1);
};

  return (

    <div className="property-details">

      <h1>{property.title}</h1>

      <img
        src={`http://localhost:5000/uploads/${property.image}`}
        alt="property"
        className="details-image"
      />

      <div className="details-info">

        <p><b>Location:</b> {property.location}</p>
        <p><b>Price:</b> ₹ {property.price}</p>
        <p><b>Bedrooms:</b> {property.bedrooms}</p>
        <p><b>Bathrooms:</b> {property.bathrooms}</p>
        <p><b>Area:</b> {property.area} sqft</p>

<div style={{
  display: "flex",
  gap: "10px",
  alignItems: "center",
  marginTop: "10px"
}}>
{/* 
  🔵 BUTTON
  <button
     className="request-btn" onClick={handlePredictPrice }
  >
    📊 Predict Price
  </button>

  🟡 INPUT FIELD 
  <input
    type="text"
    placeholder="Predicted Price"
    value={predictedPrice}
    readOnly
    className="property-input"
    style={{ width: "180px", background: "#f5f5f5" }}
  />
*/}
</div>
        <p><b>Description:</b> {property.description}</p>

        <div className="details-buttons">

          {!isOwner && (
  <>
    <button 
      className="wishlist-btn" 
      onClick={handleWishlist}
      disabled={wishlisted}
    >
      {wishlisted ? "❤️ Wishlisted" : "❤️ Wishlist"}
    </button>

    <button 
      className="request-btn" 
      onClick={handlePurchaseRequest}
      disabled={requested}
    >
      {requested ? "Requested ✔" : "Request Purchase"}
    </button>
  </>
)}


{message && (
  <p style={{ color: "green", marginTop: "10px", fontWeight: "500" }}>
    {message}
  </p>
)}

          <button className="chat-btn" onClick={handleChat}>
            💬 Open Chat
          </button>

        </div>

        {isOwner && (
          <p style={{ color: "green", marginTop: "15px", fontWeight: "600" }}>
            You are the owner of this property
          </p>
        )}

      </div>

      {/* MAP */}
      {coords && (
        <MapContainer
          center={coords}
          zoom={13}
          style={{ height: "400px", width: "100%", marginTop: "20px" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={coords} />
        </MapContainer>
      )}

      {/* NEARBY */}
      <h2>Nearby Places</h2>

<div className="nearby-list">

  {nearby.slice(0, 10).map((place, i) => {

    // ✅ SAFE TAG ACCESS (VERY IMPORTANT)
    const tags = place.tags || {};

    let type = "Place";

    if (tags.amenity === "school") type = "School";
    else if (tags.amenity === "college") type = "College";
    else if (tags.amenity === "university") type = "University";
    else if (tags.amenity === "hospital") type = "Hospital";
    else if (tags.amenity === "clinic") type = "Clinic";
    else if (tags.amenity === "pharmacy") type = "Pharmacy";
    else if (tags.amenity === "restaurant") type = "Restaurant";
    else if (tags.amenity === "cafe") type = "Cafe";
    else if (tags.amenity === "bank") type = "Bank";
    else if (tags.amenity === "atm") type = "ATM";
    else if (tags.aeroway === "aerodrome") type = "Airport";
    else if (tags.railway === "station") type = "Railway Station";
    else if (tags.amenity === "bus_station") type = "Bus Station";

    const distance = coords
      ? getDistance(coords[0], coords[1], place.lat, place.lon)
      : null;

    return (
      <div key={i} className="nearby-item">

        <span className="nearby-type">{type}</span>

        <span className="nearby-name">
          {tags.name || "Unknown"}
          {distance && ` (${distance} km)`}
        </span>

      </div>
    );
  })}

</div>

      {/* 💬 FLOAT BUTTON */}
      <div
        onClick={handleChat}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          background: "#2a5298",
          color: "white",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 999
        }}
      >
        💬
      </div>

      {/* 💬 CHAT POPUP */}
      {chatUserId && property?._id && (
        <div style={{
          position: "fixed",
          bottom: showChat ? "90px" : "-500px",
          right: "20px",
          width: "320px",
          height: "420px",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          zIndex: 999,
          transition: "0.3s"
        }}>

          {/* HEADER (FIXED) */}
          <div style={{
            background: "#2a5298",
            color: "white",
            padding: "10px",
            flexShrink: 0
          }}>
            {isOwner ? "Chat" : `Chat with ${ownerName}(owner)`}
            <span
              onClick={() => setShowChat(false)}
              style={{ float: "right", cursor: "pointer" }}
            >
              ✖
            </span>
          </div>

          {/* CHAT BODY */}
          <div style={{
            flex: 1,
            overflow: "hidden"
          }}>
            <Chat 
  receiverId={chatUserId?.toString()} 
  propertyId={property?._id?.toString()} 
/>
          </div>

        </div>
      )}

    </div>
  );
}

export default PropertyDetails;