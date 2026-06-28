import { Link } from "react-router-dom";

function Home() {

  const cardStyle = {
    background: "rgba(255,255,255,0.15)",
    padding: "25px",
    borderRadius: "15px",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.3)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    color: "white",
    transition: "0.3s",
    cursor: "pointer"
  };

  const handleHover = (e) => {
    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
  };

  return (

    <div>

      {/* 🔥 HERO SECTION */}
      <div
        style={{
          position: "relative",
          height: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560185127-6ed189bf02f4')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >

        {/* 🔥 GRADIENT OVERLAY */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.75))"
          }}
        ></div>

        {/* CONTENT */}
        <div style={{ position: "relative", zIndex: 2 }}>

          <h1 style={{ fontSize: "42px", fontWeight: "bold" }}>
            Find Your Dream Home
          </h1>

          <p style={{ marginTop: "10px", fontSize: "18px" }}>
            Buy, Sell, and Rent Properties Easily
          </p>

          <Link to="/properties">
            <button
              style={{
                padding: "12px 25px",
                marginTop: "25px",
                fontSize: "16px",
                cursor: "pointer",
                background: "#5f646b",
                color: "white",
                border: "none",
                borderRadius: "6px"
              }}
            >
              Browse Properties
            </button>
          </Link>

        </div>
      </div>


      {/* 🔥 SMOOTH TRANSITION (REMOVES WHITE GAP) */}
      <div
        style={{
          padding: "80px 40px 60px",
         background:
  "linear-gradient(to bottom, #f0f2f5 0%, #959090 40%, #7f7a7a 100%)"
        }}
      >

        {/* SECTION TITLE */}
        <h2
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "40px",
            fontSize: "32px"
          }}
        >
          Why Choose Us
        </h2>

        {/* FEATURES GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px"
          }}
        >

          {/* CARD 1 */}
          <div
            style={cardStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <h3 style={{ color: "#ff7a18" }}>🏠 Buy Property</h3>
            <p>
              Explore verified homes, apartments, and villas with best deals
              and trusted listings across multiple cities.
            </p>
          </div>

          {/* CARD 2 */}
          <div
            style={cardStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <h3 style={{ color: "#00c6ff" }}>📈 Price Prediction</h3>
            <p>
              Use AI-powered models to predict property prices instantly based
              on features like area, bedrooms, and bathrooms.
            </p>
          </div>

          {/* CARD 3 */}
          <div
            style={cardStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <h3 style={{ color: "#8e2de2" }}>💬 Contact Sellers</h3>
            <p>
              Chat directly with property owners in real-time and negotiate
              deals without brokers.
            </p>
          </div>

          {/* CARD 4 */}
          <div
            style={cardStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <h3 style={{ color: "#e5f55b" }}>➕ Add Property</h3>
            <p>
              Easily list your property and reach a large audience of buyers
              and renters instantly.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;