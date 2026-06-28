import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo1.png";
import "../styles/navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/properties");
    window.location.reload();
  };

  return (

    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 40px",
      background: "#222",
      color: "white",
      alignItems: "center"
    }}>

      {/* 🔥 LOGO + TITLE */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "10px"
      }}>
        <img
          src={logo}
          alt="logo"
          style={{
            height: "40px",
            width: "40px",
            objectFit: "contain"
          }}
        />

        <h2 style={{ margin: "0", color: "white" }}>
          Property Hub
        </h2>
      </div>

      <div></div>

      <div>

        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/properties" className="nav-link">
          Properties
        </NavLink>

        {/* Show only after login */}
        {token && (
          <>
            <NavLink to="/add-property" className="nav-link">
              Add Property
            </NavLink>

            <NavLink to="/my-properties" className="nav-link">
              My Properties
            </NavLink>
          </>
        )}

        {/* Show if NOT logged in */}
        {!token && (
          <>
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>

            <NavLink to="/register" className="nav-link">
              Register
            </NavLink>
          </>
        )}

        {token && (
          <NavLink to="/wishlist" className="nav-link">
            Wishlist
          </NavLink>
        )}

        {token && (
          <NavLink to="/my-purchase-requests" className="nav-link">
            My Purchase Requests
          </NavLink>
        )}

        {token && (
          <NavLink to="/buyer-requests" className="nav-link">
            Buyer Requests
          </NavLink>
        )}

        {/* Logout button */}
        {token && (
          <button
            onClick={handleLogout}
            style={{
              marginLeft: "15px",
              padding: "6px 12px",
              backgroundColor: "#ff4d4d",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "500"
            }}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;