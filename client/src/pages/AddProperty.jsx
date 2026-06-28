import { useState } from "react";
import API from "../services/api";
import "../styles/property.css";
import MapPicker from "../components/MapPicker";

function AddProperty() {

  const [form, setForm] = useState({
    title: "",
   
    location: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
     price: "",
    description: ""
  });

  const [image, setImage] = useState(null);
  const [location, setLocation] = useState("");
  const [predictedPrice, setPredictedPrice] = useState("");
  const [locationError, setLocationError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const isInvalidLocation = (loc) => {
  const invalidKeywords = ["lake", "river", "sea", "ocean", "water", "pond"];

  return invalidKeywords.some(word =>
    loc.toLowerCase().includes(word)
  );
};

 const handlePredictPrice = async () => {

  if (!form.bedrooms || !form.bathrooms || !form.area || !form.location) {
    alert("Enter bedrooms, bathrooms, area and location first");
    return;
  }

  try {
    const res = await API.post("/predict-price", {   // ✅ FIXED URL
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms,
      area: form.area,
      location: form.location   // ✅ IMPORTANT
    });

    setPredictedPrice(res.data.predictedPrice);

  } catch (err) {
    console.error(err);
    alert("Prediction failed");
  }
};

  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    if (isInvalidLocation(form.location)) {
  setLocationError("Enter valid location (not water bodies)");
  return;
}

if (!form.title || !form.location || !form.price) {
  alert("Please fill all required fields");
  return;
}

    try {

      const formData = new FormData();

      formData.append("title", form.title);
     
      formData.append("location", form.location);
      formData.append("bedrooms", form.bedrooms);
      formData.append("bathrooms", form.bathrooms);
      formData.append("area", form.area);
       formData.append("price", form.price);
      formData.append("description", form.description);

      if (image) {
        formData.append("image", image);
      }

      await API.post("/properties", formData, {
       headers: {
                 Authorization: `Bearer ${token}`,
             "Content-Type": "multipart/form-data"
        }
      });

      alert("Property added successfully");

      setForm({
        title:"",
       
        location:"",
        bedrooms:"",
        bathrooms:"",
        area:"",
         price:"",
        description:""
      });

      setImage(null);
      setLocation("");

    } catch (error) {

      alert("Error adding property");

    }

  };

  return (

    <div className="add-property-container">

      <div className="property-form">

        <h2>Add Property</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Property Title"
            value={form.title}
            onChange={handleChange}
            className="property-input"
          />

         

          {/* Location input */}

         <input
  type="text"
  name="location"
  placeholder="Location"
  value={form.location}
  onChange={(e) => {
    handleChange(e);

    if (isInvalidLocation(e.target.value)) {
      setLocationError("Enter valid location (not water bodies)");
    } else {
      setLocationError("");
    }
  }}
  className="property-input"
/>


{locationError && (
  <p style={{ color: "red", marginTop: "5px" }}>
    {locationError}
  </p>
)}

          {/* Map Picker */}

          <h4>Select Location on Map</h4>

          <MapPicker
  location={form.location}
  setLocation={(loc) => {

    // ✅ validation
    if (isInvalidLocation(loc)) {
      setLocationError("Enter valid location (not water bodies)");
    } else {
      setLocationError("");
    }

    // ✅ safe update
    setLocation(loc);
    setForm(prev => ({
      ...prev,
      location: loc
    }));
  }}
/>

          <p style={{marginTop:"10px"}}>
            Selected Location: <b>{location}</b>
          </p>

          <input
            type="number"
            name="bedrooms"
            placeholder="Bedrooms"
            value={form.bedrooms}
            onChange={handleChange}
            className="property-input"
            min="0"
          />

          <input
            type="number"
            name="bathrooms"
            placeholder="Bathrooms"
            value={form.bathrooms}
            onChange={handleChange}
            className="property-input"
            min="0"
          />

          <input
            type="number"
            name="area"
            placeholder="Area (sqft)"
            value={form.area}
            onChange={handleChange}
            className="property-input"
            min="0"
          />
          <button
  type="button"
  onClick={handlePredictPrice}
  className="property-btn"
>
  Predict Price
</button>

{/* Predicted Price */}
<input
  type="text"
  placeholder="Predicted Price"
  value={predictedPrice}
  readOnly
  className="property-input"
  style={{ backgroundColor: "#f5f5f5" }}
/>
           <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            className="property-input"
            min="0"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="property-textarea"
          />

         <div style={{ marginTop: "10px" }}>
  <label style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}>
    Upload Property Image
  </label>

  <input
    type="file"
    onChange={(e) => setImage(e.target.files[0])}
    className="property-input"
  />
</div>

          <button type="submit" className="property-btn">
            Add Property
          </button>

        </form>

      </div>

    </div>

  );
}

export default AddProperty;