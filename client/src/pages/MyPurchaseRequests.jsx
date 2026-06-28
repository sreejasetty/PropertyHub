import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/myRequests.css";

function MyPurchaseRequests(){

  const [requests,setRequests] = useState([]);

  const fetchRequests = async()=>{

    const token = localStorage.getItem("token");

    const res = await API.get("/purchase", {
  headers: {
    Authorization: `Bearer ${token}`
  }
});
    console.log("REQUESTS:", res.data);
    setRequests(res.data);

  };

  useEffect(()=>{
    fetchRequests();
  },[]);


  return(

    <div className="requests-container">

      <h2 align="center">My Purchase Requests</h2>

      <div className="requests-grid">

        {requests.map(req=>{

          const property = req.property;

          return(

            <div key={req._id} className="request-card">

              <img
                src={`http://localhost:5000/uploads/${property.image}`}
                alt="property"
                className="request-image"
              />

              <div className="request-content">

                <h3>{property.title}</h3>

                <p>📍 {property.location}</p>

                <p className="request-price">
                  ₹ {property.price}
                </p>

                <p className={`status ${req.status}`}>
                  Status: {req.status}
                </p>

                <Link to={`/property/${property._id}`}>
                  <button className="view-btn">
                    View Details
                  </button>
                </Link>

              </div>

            </div>

          )

        })}

      </div>

    </div>

  );

}

export default MyPurchaseRequests;