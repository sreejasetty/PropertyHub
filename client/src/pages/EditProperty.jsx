import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/property.css";

function EditProperty() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    description: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {

    const fetchProperty = async () => {

      const res = await API.get(`/properties/${id}`);

      setForm(res.data);

    };

    fetchProperty();

  }, [id]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await API.put(`/properties/${id}`, form, {
      headers: { Authorization: `Bearer ${token}` }
    });

    alert("Property updated");

    navigate("/my-properties");

  };

  return (

    <div className="add-property-container">

      <div className="property-form">

        <h2>Edit Property</h2>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="property-input"
          />

          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            className="property-input"
          />

          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            className="property-input"
          />

          <input
            name="bedrooms"
            value={form.bedrooms}
            onChange={handleChange}
            className="property-input"
          />

          <input
            name="bathrooms"
            value={form.bathrooms}
            onChange={handleChange}
            className="property-input"
          />

          <input
            name="area"
            value={form.area}
            onChange={handleChange}
            className="property-input"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="property-textarea"
          />

          <button className="property-btn">
            Update Property
          </button>

        </form>

      </div>

    </div>

  );
}

export default EditProperty;