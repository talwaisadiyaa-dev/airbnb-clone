import { useState, useRef } from "react";

const homes = [
  { id: 1, title: "Apartment in Candolim", location: "North Goa", price: "₹12,214", nights: "2 nights", rating: "4.87", badge: null, image: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=400&h=300&fit=crop" },
  { id: 2, title: "Flat in Candolim", location: "Goa", price: "₹7,116", nights: "2 nights", rating: "4.98", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop" },
  { id: 3, title: "Apartment in Siolim", location: "North Goa", price: "₹9,109", nights: "2 nights", rating: "4.97", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop" },
  { id: 4, title: "Boutique hotel in Siolim", location: "Goa", price: "₹6,584", nights: "2 nights", rating: "4.94", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop" },
  { id: 5, title: "Home in Baga", location: "North Goa", price: "₹21,060", nights: "2 nights", rating: "5.0", badge: null, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop" },
  { id: 6, title: "Flat in Siolim", location: "North Goa", price: "₹4,635", nights: "2 nights", rating: "4.89", badge: null, image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=400&h=300&fit=crop" },
  { id: 7, title: "Villa in Candolim", location: "North Goa", price: "₹21,911", nights: "2 nights", rating: "4.9", badge: null, image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=300&fit=crop" },
];

const mysoreHomes = [
  { id: 8, title: "Home in Mysore", location: "Mysore, Karnataka", price: "₹8,403", nights: "2 nights", rating: "4.85", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop" },
  { id: 9, title: "Flat in Mysore", location: "Mysore", price: "₹7,219", nights: "2 nights", rating: "4.86", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=300&fit=crop" },
  { id: 10, title: "Room in Mysore", location: "Mysore", price: "₹4,017", nights: "2 nights", rating: "4.88", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=400&h=300&fit=crop" },
  { id: 11, title: "Home in Mysore", location: "Mysore, Karnataka", price: "₹6,655", nights: "2 nights", rating: "4.77", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop" },
  { id: 12, title: "Home in Mysore", location: "Mysore", price: "₹6,845", nights: "2 nights", rating: "4.9", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop" },
  { id: 13, title: "Home in Mysore", location: "Mysore", price: "₹8,514", nights: "2 nights", rating: "4.91", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop" },
  { id: 14, title: "Farm stay in Kalalavadi", location: "Mysore, Karnataka", price: "₹8,673", nights: "2 nights", rating: "4.8", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
];

const nilgirisHomes = [
  { id: 15, title: "Home in The Nilgiris", location: "The Nilgiris", price: "₹27,103", nights: "2 nights", rating: "4.96", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&h=300&fit=crop" },
  { id: 16, title: "Villa in Nenmeni", location: "The Nilgiris", price: "₹41,083", nights: "2 nights", rating: "4.96", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop" },
  { id: 17, title: "Place to stay in Ooty", location: "The Nilgiris", price: "₹35,000", nights: "2 nights", rating: "4.86", badge: null, image: "https://images.unsplash.com/photo-1595521624989-edc9eb8d6dba?w=400&h=300&fit=crop" },
  { id: 18, title: "Room in The Nilgiris", location: "The Nilgiris", price: "₹5,184", nights: "2 nights", rating: "4.78", badge: null, image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop" },
  { id: 19, title: "Villa in Ooty", location: "The Nilgiris", price: "₹27,731", nights: "2 nights", rating: "4.97", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=400&h=300&fit=crop" },
  { id: 20, title: "Place to stay in The Nilgiris", location: "The Nilgiris", price: "₹11,412", nights: "2 nights", rating: "5.0", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop" },
  { id: 21, title: "Earthen home in The Nilgiris", location: "The Nilgiris", price: "₹15,977", nights: "2 nights", rating: "4.91", badge: null, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop" },
];

const kodaguHomes = [
  { id: 22, title: "Farm stay in ಕೊಡಗು", location: "Kodagu", price: "₹9,130", nights: "2 nights", rating: "4.79", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&h=300&fit=crop" },
  { id: 23, title: "Guest house in Valnur Thyagathur", location: "Kodagu", price: "₹14,379", nights: "2 nights", rating: "4.92", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop" },
  { id: 24, title: "Room in Kigallu", location: "Kodagu", price: "₹9,586", nights: "2 nights", rating: "4.98", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400&h=300&fit=crop" },
  { id: 25, title: "Home in Madikeri", location: "Kodagu", price: "₹4,109", nights: "2 nights", rating: "4.77", badge: null, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop" },
  { id: 26, title: "Tiny home in Cherambane", location: "Kodagu", price: "₹6,000", nights: "2 nights", rating: "4.82", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=300&fit=crop" },
  { id: 27, title: "Farm stay in Kodagu", location: "Kodagu", price: "₹14,996", nights: "2 nights", rating: "5.0", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop" },
  { id: 28, title: "Farm stay in Cherambane", location: "Kodagu", price: "₹2,800", nights: "2 nights", rating: "4.91", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop" },
];

const wayanadHomes = [
  { id: 29, title: "Room in Kalpetta", location: "Wayanad", price: "₹10,577", nights: "2 nights", rating: "4.95", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=300&fit=crop" },
  { id: 30, title: "Farm stay in Krishnagiri", location: "Wayanad", price: "₹5,706", nights: "2 nights", rating: "4.92", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop" },
  { id: 31, title: "Room in Kottathara", location: "Wayanad", price: "₹6,391", nights: "2 nights", rating: "4.87", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop" },
  { id: 32, title: "Place to stay in Kalpetta", location: "Wayanad", price: "₹6,161", nights: "2 nights", rating: "4.88", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=400&h=300&fit=crop" },
  { id: 33, title: "Home in Vayittiri", location: "Wayanad", price: "₹11,723", nights: "2 nights", rating: "4.78", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&h=300&fit=crop" },
  { id: 34, title: "Cabin in Wayanad", location: "Wayanad", price: "₹8,445", nights: "2 nights", rating: "5.0", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop" },
];

const ernakulamHomes = [
  { id: 35, title: "Place to stay in Kochi", location: "Ernakulam", price: "₹3,451", nights: "2 nights", rating: "4.92", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop" },
  { id: 36, title: "Place to stay in Ernākulam", location: "Ernakulam", price: "₹1,798", nights: "2 nights", rating: "5.0", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop" },
  { id: 37, title: "Flat in Ernākulam", location: "Ernakulam", price: "₹4,563", nights: "2 nights", rating: "4.93", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop" },
  { id: 38, title: "Flat in Kochi", location: "Ernakulam", price: "₹4,622", nights: "2 nights", rating: "4.95", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&h=300&fit=crop" },
  { id: 39, title: "Home in Kochi", location: "Ernakulam", price: "₹7,304", nights: "2 nights", rating: "4.92", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=300&fit=crop" },
  { id: 40, title: "Room in Ernākulam", location: "Ernakulam", price: "₹2,511", nights: "2 nights", rating: "5.0", badge: "Guest favourite", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop" },
];

function AirbnbLogo() {
  return (
    <svg viewBox="0 0 1000 1000" style={{ width: 30, height: 30 }} fill="#FF385C">
      <path d="M499.3 736.7c-51-64-81-120.1-91-168.1-10-48 0-84 20-108 20-24 50-36 91-36 40 0 71 12 91 36 20 24 30 61 20 108-10 48-40 104.1-91 168.1zm368.2 55.7c-2 12-8 23-16 31-9 9-20 15-32 18-12 2-124 5-254.1 5-129.1 0-241.1-3-253.1-5-12-3-23-9-32-18-8-8-14-19-16-31-2-9-2-16 0-22 5-42 45-71 72-86-16-57-13-107 4-146 22-51 65-86 110-86 44 0 88 35 110 86 17 39 20 89 4 146 27 15 67 44 72 86 2 6 2 13 0 22zm-368.2-429c-69 0-125 56-125 125 0 68 56 125 125 125 68 0 125-57 125-125 0-69-57-125-125-125zm0-175c-165.1 0-299.1 134-299.1 299.1s134 299.2 299.1 299.2 299.2-134.1 299.2-299.2-134.1-299.1-299.2-299.1z"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
      <path d="M6 1l1.39 2.82L10.5 4.27l-2.25 2.19.53 3.1L6 8.02 3.22 9.56l.53-3.1L1.5 4.27l3.11-.45z" />
    </svg>
  );
}

function HeartButton({ filled, onClick }) {
  return (
    <button onClick={onClick} style={{
      position: "absolute", top: 10, right: 10,
      background: "none", border: "none", padding: 0,
      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 2,
    }}>
      <svg width="24" height="24" viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.4))" }}>
        <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 00-14 0 6.98 6.98 0 00-14 0c0 7 7 12.27 14 17z"
          fill={filled ? "#FF385C" : "white"} stroke={filled ? "#FF385C" : "white"} strokeWidth="2" />
      </svg>
    </button>
  );
}

function PropertyCard({ home, onLoginRequired }) {
  const [liked, setLiked] = useState(false);

  const handleHeart = (e) => {
    e.stopPropagation();
    if (!liked) {
      onLoginRequired(() => setLiked(true));
    } else {
      setLiked(false);
    }
  };

  return (
    <div style={{ cursor: "pointer", minWidth: 0 }}>
      <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
        <img
          src={home.image}
          alt={home.title}
          style={{ width: "100%", height: 200, objectFit: "cover", display: "block", transition: "transform 0.3s ease" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.03)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
        {home.badge && (
          <div style={{
            position: "absolute", top: 10, left: 10,
            background: "white", borderRadius: 6, padding: "4px 8px",
            fontSize: 11, fontWeight: 600, color: "#222",
          }}>
            {home.badge}
          </div>
        )}
        <HeartButton filled={liked} onClick={handleHeart} />
      </div>
      <div style={{ paddingTop: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 4 }}>
          <p style={{ margin: 0, fontWeight: 600, fontSize: 13.5, color: "#222", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{home.title}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 2, color: "#222", flexShrink: 0 }}>
            <StarIcon />
            <span style={{ fontSize: 13 }}>{home.rating}</span>
          </div>
        </div>
        <p style={{ margin: "1px 0 0", color: "#717171", fontSize: 13 }}>{home.location}</p>
        <p style={{ margin: "3px 0 0", fontSize: 13, color: "#222" }}>
          <strong>{home.price}</strong> <span style={{ color: "#717171" }}>for {home.nights}</span>
        </p>
      </div>
    </div>
  );
}

function LoginModal({ onClose, onSuccess }) {
  const [email, setEmail] = useState("");

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999,
    }} onClick={onClose}>
      <div style={{
        background: "white", borderRadius: 16, padding: "24px 24px 32px",
        width: "90%", maxWidth: 480, position: "relative",
        boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
      }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #ebebeb" }}>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: "50%" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <span style={{ fontWeight: 600, fontSize: 15, color: "#222" }}>Log in or sign up</span>
          <div style={{ width: 24 }} />
        </div>

        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <svg viewBox="0 0 1000 1000" style={{ width: 40, height: 40 }} fill="#FF385C">
            <path d="M499.3 736.7c-51-64-81-120.1-91-168.1-10-48 0-84 20-108 20-24 50-36 91-36 40 0 71 12 91 36 20 24 30 61 20 108-10 48-40 104.1-91 168.1zm368.2 55.7c-2 12-8 23-16 31-9 9-20 15-32 18-12 2-124 5-254.1 5-129.1 0-241.1-3-253.1-5-12-3-23-9-32-18-8-8-14-19-16-31-2-9-2-16 0-22 5-42 45-71 72-86-16-57-13-107 4-146 22-51 65-86 110-86 44 0 88 35 110 86 17 39 20 89 4 146 27 15 67 44 72 86 2 6 2 13 0 22zm-368.2-429c-69 0-125 56-125 125 0 68 56 125 125 125 68 0 125-57 125-125 0-69-57-125-125-125zm0-175c-165.1 0-299.1 134-299.1 299.1s134 299.2 299.1 299.2 299.2-134.1 299.2-299.2-134.1-299.1-299.2-299.1z"/>
          </svg>
        </div>

        <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600, color: "#222" }}>Welcome to Airbnb</h2>

        <div style={{ position: "relative", marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Phone number or email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width: "100%", border: "1px solid #b0b0b0", borderRadius: 8,
              padding: "16px 14px", fontSize: 15, boxSizing: "border-box",
              outline: "none", color: "#222",
            }}
          />
        </div>

        <p style={{ fontSize: 13, color: "#222", lineHeight: 1.5, marginBottom: 16 }}>
          We'll call or text you to confirm your number. Standard message and data rates apply.{" "}
          <span style={{ textDecoration: "underline", cursor: "pointer" }}>Privacy Policy</span>
        </p>

        <button onClick={onSuccess} style={{
          width: "100%", background: "linear-gradient(to right, #e61e4d, #e31c5f, #d70466)",
          color: "white", border: "none", borderRadius: 8, padding: "14px",
          fontSize: 16, fontWeight: 600, cursor: "pointer", marginBottom: 16,
        }}>
          Continue
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: "#ddd" }} />
          <span style={{ color: "#717171", fontSize: 13 }}>or</span>
          <div style={{ flex: 1, height: 1, background: "#ddd" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Google */}
          <button style={{
            width: "100%", borderRadius: 8, border: "1px solid #ddd",
            background: "white", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", padding: "12px 16px", gap: 12,
          }}>
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 2.9l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.6-8 19.6-20 0-1.3-.1-2.7-.4-4z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.8 19 13 24 13c3 0 5.8 1.1 7.9 2.9l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.5-5l-6.2-5.3C29.4 35.5 26.8 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.6 5.1C9.8 39.7 16.4 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.2-2.3 4.1-4.1 5.4l6.2 5.3C41 35.3 44 30 44 24c0-1.3-.1-2.7-.4-4z"/>
            </svg>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#222" }}>Continue with Google</span>
          </button>
          {/* Apple */}
          <button style={{
            width: "100%", borderRadius: 8, border: "1px solid #ddd",
            background: "white", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center", padding: "12px 16px", gap: 12,
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#222">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#222" }}>Continue with Apple</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ScrollRow({ title, homes, onLoginRequired }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 900, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const arrowStyle = (visible) => ({
    width: 32, height: 32, borderRadius: "50%", border: "1px solid #b0b0b0",
    background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)", opacity: visible ? 1 : 0.3, pointerEvents: visible ? "auto" : "none",
    transition: "all 0.2s",
  });

  return (
    <section style={{ paddingBottom: 40 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, color: "#222" }}>{title}</h2>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => scroll(-1)} style={arrowStyle(canScrollLeft)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button onClick={() => scroll(1)} style={arrowStyle(canScrollRight)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        onScroll={onScroll}
        style={{
          display: "flex", gap: 16,
          overflowX: "auto", scrollbarWidth: "none", msOverflowStyle: "none",
          padding: "0 40px",
        }}
      >
        {homes.map(h => (
          <div key={h.id} style={{ flex: "0 0 calc(14.28% - 14px)", minWidth: 180, maxWidth: 240 }}>
            <PropertyCard home={h} onLoginRequired={onLoginRequired} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Homes");
  const [loginModal, setLoginModal] = useState({ open: false, onSuccess: null });

  const handleLoginRequired = (callback) => {
    setLoginModal({ open: true, onSuccess: callback });
  };

  const handleLoginSuccess = () => {
    if (loginModal.onSuccess) loginModal.onSuccess();
    setLoginModal({ open: false, onSuccess: null });
  };

  const categories = [
    {
      label: "Homes",
      icon: (active) => (
        <img src="https://a0.muscache.com/pictures/8e507f16-4943-4be9-b707-59bd38d56309.jpg" alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
      ),
    },
    {
      label: "Experiences",
      isNew: true,
      icon: () => (
        <img src="https://a0.muscache.com/pictures/ec9c2350-8974-4f5b-b908-5f8a71f3fc33.jpg" alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
      ),
    },
    {
      label: "Services",
      isNew: true,
      icon: () => (
        <img src="https://a0.muscache.com/pictures/8745b411-fef8-4b43-b0dc-2ac9c9cde935.jpg" alt="" style={{ width: 28, height: 28, objectFit: "contain" }} />
      ),
    },
  ];

  return (
    <div style={{ background: "#fff", minHeight: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        div::-webkit-scrollbar { display: none; }
        button:hover { background-color: #f7f7f7 !important; }
      `}</style>

      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 40px", borderBottom: "1px solid #ebebeb",
        position: "sticky", top: 0, background: "white", zIndex: 100,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
          <AirbnbLogo />
          <span style={{ fontSize: 20, fontWeight: 700, color: "#FF385C", letterSpacing: "-0.5px" }}>airbnb</span>
        </div>

        {/* Center Tabs */}
        <div style={{ display: "flex", gap: 0 }}>
          {categories.map(cat => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(cat.label)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "8px 16px", fontSize: 14, fontWeight: activeTab === cat.label ? 600 : 400,
                color: activeTab === cat.label ? "#222" : "#717171",
                borderBottom: activeTab === cat.label ? "2px solid #222" : "2px solid transparent",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                position: "relative", transition: "color 0.15s",
              }}
            >
              {cat.isNew && (
                <span style={{
                  position: "absolute", top: 0, right: 6,
                  background: "#222", color: "white", fontSize: 9,
                  padding: "1px 4px", borderRadius: 4, fontWeight: 700, letterSpacing: "0.3px",
                }}>NEW</span>
              )}
              {cat.icon(activeTab === cat.label)}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <button onClick={() => handleLoginRequired(() => {})} style={{
            background: "none", border: "none", cursor: "pointer",
            fontSize: 14, fontWeight: 600, color: "#222", padding: "10px 14px",
            borderRadius: 22, transition: "background 0.2s",
          }}>
            Become a host
          </button>

          <button style={{
            background: "none", border: "none", cursor: "pointer",
            padding: 10, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
            </svg>
          </button>

          <button onClick={() => handleLoginRequired(() => {})} style={{
            display: "flex", alignItems: "center", gap: 10,
            border: "1px solid #ddd", borderRadius: 22, padding: "6px 10px",
            background: "white", cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            transition: "box-shadow 0.2s",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <div style={{
              width: 30, height: 30, borderRadius: "50%", background: "#717171",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z" />
              </svg>
            </div>
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      <div style={{ padding: "20px 40px 0", display: "flex", justifyContent: "center" }}>
        <div style={{
          display: "flex", alignItems: "center",
          border: "1px solid #ddd", borderRadius: 40,
          boxShadow: "0 1px 8px rgba(0,0,0,0.15)",
          overflow: "hidden", background: "white",
        }}>
          {[
            { label: "Where", placeholder: "Search destinations" },
            { label: "When", placeholder: "Add dates" },
            { label: "Who", placeholder: "Add guests" },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex", flexDirection: "column",
              padding: "12px 20px",
              borderRight: i < 2 ? "1px solid #ddd" : "none",
              minWidth: 160, cursor: "pointer",
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#222" }}>{item.label}</span>
              <span style={{ fontSize: 13, color: "#717171" }}>{item.placeholder}</span>
            </div>
          ))}
          <div style={{ padding: "0 6px" }}>
            <button style={{
              background: "#FF385C", border: "none", borderRadius: "50%",
              width: 44, height: 44, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main style={{ paddingTop: 28 }}>
        <ScrollRow title="Popular homes in North Goa" homes={homes} onLoginRequired={handleLoginRequired} />
        <ScrollRow title="Stay in Mysore" homes={mysoreHomes} onLoginRequired={handleLoginRequired} />
        <ScrollRow title="Homes in The Nilgiris" homes={nilgirisHomes} onLoginRequired={handleLoginRequired} />
        <ScrollRow title="Places to stay in Kodagu" homes={kodaguHomes} onLoginRequired={handleLoginRequired} />
        <ScrollRow title="Check out homes in Wayanad" homes={wayanadHomes} onLoginRequired={handleLoginRequired} />
        <ScrollRow title="Popular homes in Ernakulam" homes={ernakulamHomes} onLoginRequired={handleLoginRequired} />
      </main>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #ebebeb", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#222" }}>© 2025 Airbnb, Inc.</span>
        <div style={{ display: "flex", gap: 16 }}>
          {["Privacy", "Terms", "Sitemap", "Company details"].map(item => (
            <span key={item} style={{ fontSize: 13, color: "#222", cursor: "pointer", textDecoration: "underline" }}>{item}</span>
          ))}
        </div>
      </footer>

      {/* Login Modal */}
      {loginModal.open && (
        <LoginModal
          onClose={() => setLoginModal({ open: false, onSuccess: null })}
          onSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}
