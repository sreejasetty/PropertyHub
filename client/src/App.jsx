import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "./services/api";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyList from "./pages/PropertyList";
import PropertyDetails from "./pages/PropertyDetails";
import AddProperty from "./pages/AddProperty";
import MyProperties from "./pages/MyProperties";
import EditProperty from "./pages/EditProperty";
import Wishlist from "./pages/Wishlist";
import MyPurchaseRequests from "./pages/MyPurchaseRequests";
import BuyerRequests from "./pages/BuyerRequests";
import Chat from "./pages/Chat";

function AppContent() {

  const [showChat, setShowChat] = useState(false);
  const [chatUserId, setChatUserId] = useState(null);
  const [chatPropertyId, setChatPropertyId] = useState(null);
  const [chatList, setChatList] = useState([]);

  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {

    if (!userId) return;

    const fetchChats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/messages/my-chats", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setChatList(res.data);

      } catch (err) {
        console.log(err);
      }
    };

    fetchChats();
    const interval = setInterval(fetchChats, 3000);

    return () => clearInterval(interval);

  }, [userId]);

  return (
    <>
      <Navbar />

      {showChat && (
        <div style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "380px",
          height: "500px",
          background: "white",
          borderRadius: "15px",
          display: "flex",
          flexDirection: "row",
          zIndex: 1000,
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          overflow: "hidden"
        }}>

          {/* CHAT LIST */}
          <div style={{
            width: "130px",
            borderRight: "1px solid #ddd",
            overflowY: "auto"
          }}>
            {chatList.map((chat, i) => (
              <div
                key={i}
                onClick={() => {
                  setChatUserId(chat.otherUser);
                  setChatPropertyId(chat.propertyId);
                }}
                style={{
                  padding: "10px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee"
                }}
              >
                👤 {chat.userName || chat.otherUser?.slice(-4)}
              </div>
            ))}
          </div>

          {/* CHAT WINDOW */}
          <div style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            height: "100%",
            minHeight: 0
          }}>

            {/* HEADER */}
            <div style={{
              background: "#2a5298",
              color: "white",
              padding: "10px",
              flexShrink: 0
            }}>
              Chat
              <span
                onClick={() => setShowChat(false)}
                style={{ float: "right", cursor: "pointer" }}
              >
                ✖
              </span>
            </div>

            {/* BODY */}
            <div style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              minHeight: 0
            }}>
              {chatUserId ? (
                <Chat
                  receiverId={chatUserId}
                  propertyId={chatPropertyId}
                />
              ) : (
                <p style={{ padding: "20px" }}>Select a chat</p>
              )}
            </div>

          </div>

        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/properties" element={<PropertyList />} />
        <Route path="/property/:id" element={<PropertyDetails />} />

        <Route path="/add-property" element={<AddProperty />} />
        <Route path="/my-properties" element={<MyProperties />} />
        <Route path="/edit-property/:id" element={<EditProperty />} />

        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/my-purchase-requests" element={<MyPurchaseRequests />} />
        <Route path="/buyer-requests" element={<BuyerRequests />} />

        <Route path="/chat/:receiverId/:propertyId" element={<Chat />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;