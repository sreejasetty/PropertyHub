import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const validateForm = () => {

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!form.name && !form.email && !form.password) {
      setError("All fields are required");
      return false;
    }

    if (!form.name) return setError("Please enter your name"), false;
    if (!form.email) return setError("Please enter your email"), false;
    if (!form.password) return setError("Please enter your password"), false;

    if (!nameRegex.test(form.name)) {
      setError("Name should contain only letters");
      return false;
    }

    if (!emailRegex.test(form.email)) {
      setError("Email must end with @gmail.com");
      return false;
    }

    if (!passwordRegex.test(form.password)) {
      setError("Password must contain 8+ characters, uppercase, lowercase, number and special character");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    if (!validateForm()) return;

    try {

      await API.post("/auth/register", form);

      const res = await API.post("/auth/login", {
        email: form.email,
        password: form.password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);

      navigate("/properties");

    } catch (error) {

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Registration failed. Try again");
      }
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501183638710-841dd1904471')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative"
      }}
    >

      {/* 🔥 OVERLAY */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)"
        }}
      ></div>

      {/* 🔥 REGISTER BOX */}
      <div
        className="auth-box"
        style={{
          position: "relative",
          zIndex: 2,
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)"
        }}
      >

        <h2 style={{ color: "white" }}>Create Account</h2>

        {error && (
          <p style={{ color: "red", marginBottom: "10px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="auth-input"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="auth-input"
          />

          
         {/* 👁️ PASSWORD FIELD WITH TOGGLE */}
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="auth-input"
            />

            <span
  onClick={() => setShowPassword(!showPassword)}
  style={{
    position: "absolute",
    right: "12px",
    top: "60%",
    transform: "translateY(-50%)",
    display: "flex",           // ✅ IMPORTANT
    alignItems: "center",      // ✅ CENTER vertically
    height: "100%",            // ✅ MATCH input height
    cursor: "pointer"
  }}
>
               {showPassword ? (
      // 👁️‍🗨️ HIDE ICON
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="#555"
        viewBox="0 0 24 24"
      >
        <path d="M17.94 17.94A10.9 10.9 0 0 1 12 19C7 19 2.73 15.11 1 12c.73-1.34 1.78-2.8 3.06-4.06L1 4.88 2.12 3.76l18.12 18.12-1.12 1.12-2.18-2.18zM12 5c5 0 9.27 3.89 11 7-.58 1.06-1.41 2.18-2.44 3.18l-1.45-1.45A6.99 6.99 0 0 0 12 7c-1.3 0-2.53.36-3.58.99L6.91 6.48A10.9 10.9 0 0 1 12 5zm0 4a3 3 0 0 1 3 3c0 .34-.06.66-.17.95l-3.78-3.78c.29-.11.61-.17.95-.17zM9 12c0-.34.06-.66.17-.95l3.78 3.78c-.29.11-.61.17-.95.17a3 3 0 0 1-3-3z" />
      </svg>
    ) : (
      // 👁️ SHOW ICON
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="#555"
        viewBox="0 0 24 24"
      >
        <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    )}
            </span>
          </div>

          <button type="submit" className="auth-btn">
            Register
          </button>

        </form>

        <p className="auth-link" style={{ color: "white" }}>
          Already have an account? <Link to="/login" >Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;