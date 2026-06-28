import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/wishlist.css";

function Wishlist(){

  const [items,setItems]=useState([]);

  const fetchWishlist = async()=>{

    const token = localStorage.getItem("token");

    const res = await API.get("/wishlist",{
      headers:{ Authorization: `Bearer ${token}` }
    });

    setItems(res.data);

  };

  useEffect(()=>{
    fetchWishlist();
  },[]);


  const removeItem = async(id)=>{

    const token = localStorage.getItem("token");

    await API.delete(`/wishlist/${id}`,{
      headers:{ Authorization: `Bearer ${token}` }
    });

    fetchWishlist();

  };


  return(

    <div className="wishlist-container">

      <h2 align="center">My Wishlist</h2>

      <div className="wishlist-grid">

        {items.map(item=>{

          const property = item.property;

          return(

            <div key={item._id} className="wishlist-card">

              <img
                src={`http://localhost:5000/uploads/${property.image}`}
                alt="property"
                className="wishlist-image"
              />

              <div className="wishlist-content">

                <h3>{property.title}</h3>

                <p>📍 {property.location}</p>

                <p className="wishlist-price">
                  ₹ {property.price}
                </p>

                <div className="wishlist-buttons">

                  <Link to={`/property/${property._id}`}>
                    <button className="view-btn">
                      View Details
                    </button>
                  </Link>

                  <button
                    className="remove-btn"
                    onClick={()=>removeItem(item._id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            </div>

          )

        })}

      </div>

    </div>

  );

}

export default Wishlist;