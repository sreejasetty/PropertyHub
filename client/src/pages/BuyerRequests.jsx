import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/sellerRequests.css";

function BuyerRequests(){

  const [requests,setRequests] = useState([]);

  const fetchRequests = async()=>{

    const token = localStorage.getItem("token");

    const res = await API.get("/purchase/seller",{
      headers:{Authorization: `Bearer ${token}`}
    });

    setRequests(res.data);

  };

  useEffect(()=>{
    fetchRequests();
  },[]);


  const updateStatus = async(id,status)=>{

    const token = localStorage.getItem("token");

    await API.put(
      `/purchase/${id}`,
      {status},
      {headers:{ Authorization: `Bearer ${token}`}}
    );

    fetchRequests();

  };


  return(

    <div className="seller-requests-container">

      <h2 align="center">Requests For My Properties</h2>

      <div className="seller-requests-grid">

        {requests.map(req=>{

          const property = req.property;

          return(

            <div key={req._id} className="seller-request-card">

              <img
                src={`http://localhost:5000/uploads/${property.image}`}
                alt="property"
                className="seller-request-image"
              />

              <div className="seller-request-content">

                <h3>{property.title}</h3>

                <p>📍 {property.location}</p>

                <p className="price">₹ {property.price}</p>

                <p>Buyer: {req.buyer.name}</p>

                <p>Email: {req.buyer.email}</p>

                <p className={`status ${req.status}`}>
                  Status: {req.status}
                </p>

                {req.status === "Pending" && (

                  <div className="seller-request-buttons">

                    <button
                      className="accept-btn"
                      onClick={()=>updateStatus(req._id,"Accepted")}
                    >
                      Accept
                    </button>

                    <button
                      className="reject-btn"
                      onClick={()=>updateStatus(req._id,"Rejected")}
                    >
                      Reject
                    </button>

                  </div>

                )}

                <Link to={`/property/${property._id}`}>
                  <button className="view-btn">
                    View Property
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

export default BuyerRequests;