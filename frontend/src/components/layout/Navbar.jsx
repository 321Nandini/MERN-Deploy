// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import SearchBar from "../ui/SearchBar";
// import NotificationSlide from "../notifications/NotificationSlide";
// import NavIcon from "../ui/NavIcon";
// import {
//   FaHome,
//   FaPlus,
//   FaPlay,
//   FaComment,
//   FaBell,
//   FaUser,
//   FaMoon,
//   FaSun,
// } from "react-icons/fa";

// const Navbar = () => {
//   // Load saved theme from localStorage. If no saved theme, default to light (isDark = false).
//   const [isDark, setIsDark] = useState(() => {
//     try {
//       const saved = localStorage.getItem("theme");
//       if (saved === "dark") return true;
//       if (saved === "light") return false;
//     } catch (e) {
//       // ignore localStorage errors and fall back to default
//     }
//     return false;
//   });
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);
//   const navigate = useNavigate();
//   const [showNotif, setShowNotif] = useState(false);
//   const [unreadCount, setUnreadCount] = useState(3); 


//   useEffect(() => {
//     // Default CSS uses dark variables; toggle a `light` class on body
//     // to switch to a light theme when `isDark` is false.
//     if (isDark) document.body.classList.remove("light");
//     else document.body.classList.add("light");

//     // Persist selection so reload keeps the chosen theme
//     try {
//       localStorage.setItem("theme", isDark ? "dark" : "light");
//     } catch (e) {
//       // ignore write errors
//     }
//   }, [isDark]);

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setDropdownOpen(false);
//       }
//     }
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <img src="/logo.png" alt="logo" className="logo" />
//         <h1 className="brand">SuperX</h1>
//       </div>

//       <div className="navbar-center">
//         <SearchBar />
//       </div>

//       <div className="navbar-right">
//         <NavIcon
//           isThemeToggle
//           checked={isDark}
//           onChange={() => setIsDark(s => !s)}
//         />
//         <NavIcon icon={<FaHome />} active onClick={() => navigate("/")} />
//         <NavIcon icon={<FaPlus />} onClick={() => navigate("/create")} />
//         {/* <NavIcon icon={<FaPlay />} /> */}
//         <NavIcon icon={<FaComment />} onClick={()=> navigate("/chat")}/>
//         {/* <NavIcon icon={<FaBell />}    onClick={() => setShowNotif(true)}/> */}
//         <div className="notif-icon-wrapper" onClick={() => {
//   setShowNotif(true);
//   setUnreadCount(0); // clear when opened
// }}>
//   <NavIcon icon={<FaBell />} />

//   {unreadCount > 0 && (
//     <span className="notif-dot" />
//   )}
// </div>
//         <NotificationSlide
//   open={showNotif}
//   onClose={() => setShowNotif(false)}
// />

//         <div ref={dropdownRef} style={{ position: "relative" }}>
//           <NavIcon
//             icon={<FaUser />}
//             onClick={e => {
//               e.stopPropagation();
//               setDropdownOpen(s => !s);
//             }}
//           />
//           {dropdownOpen && (
//             <div
//               style={{
//                 position: "absolute",
//                 top: "calc(100% + 8px)",
//                 right: 0,
//                 background: "var(--card-bg, #fff)",
//                 border: "1px solid var(--border-color, #ddd)",
//                 borderRadius: 8,
//                 boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//                 minWidth: 180,
//                 zIndex: 1000,
//                 overflow: "hidden",
//               }}
//             >
//               <button
//                 style={{
//                   width: "100%",
//                   padding: "10px 14px",
//                   border: "none",
//                   background: "transparent",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontSize: 14,
//                 }}
//                 onClick={() => {
//                   navigate("/profile");
//                   setDropdownOpen(false);
//                 }}
//               >
//                 👤 View Profile
//               </button>
//               <button
//                 style={{
//                   width: "100%",
//                   padding: "10px 14px",
//                   border: "none",
//                   background: "transparent",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontSize: 14,
//                 }}
//                 onClick={() => alert("Saved")}
//               >
//                 💾 Saved
//               </button>
//               <button
//                 style={{
//                   width: "100%",
//                   padding: "10px 14px",
//                   border: "none",
//                   background: "transparent",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontSize: 14,
//                 }}
//                 onClick={() => alert("Settings")}
//               >
//                 ⚙️ Settings
//               </button>
//               <button
//                 style={{
//                   width: "100%",
//                   padding: "10px 14px",
//                   border: "none",
//                   background: "transparent",
//                   textAlign: "left",
//                   cursor: "pointer",
//                   fontSize: 14,
//                   borderTop: "1px solid var(--border-color, #eee)",
//                 }}
//                 onClick={() => alert("Sign out")}
//               >
//                 🚪 Sign out
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;





import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase"; // ✅ adjust path if needed

import SearchBar from "../ui/SearchBar";
import NotificationSlide from "../notifications/NotificationSlide";
import NavIcon from "../ui/NavIcon";

import {
  FaHome,
  FaPlus,
  FaComment,
  FaBell,
  FaUser,
} from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const {user}=useAuth();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [notifi, setNotifi] = useState(null);

  // 🌗 Theme state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark";
  });

  // 🌗 Apply theme
  useEffect(() => {
    if (isDark) document.body.classList.remove("light");
    else document.body.classList.add("light");

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  // ❌ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // 🚪 LOGOUT HANDLER (IMPORTANT)
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/", { replace: true }); // ⬅ Landing page
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <img src="/logo.png" alt="logo" className="logo" />
        <h1 className="brand">SuperX</h1>
      </div>

      {/* CENTER */}
      <div className="navbar-center">
        <SearchBar />
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        {/* Theme toggle */}
        <NavIcon
          isThemeToggle
          checked={isDark}
          onChange={() => setIsDark(v => !v)}
        />

        <NavIcon icon={<FaHome />} onClick={() => navigate("/feed")} />
        <NavIcon icon={<FaPlus />} onClick={() => navigate("/create")} />
        <NavIcon icon={<FaComment />} onClick={() => navigate("/chat")} />

        {/* Notifications */}
        <div
          className="notif-icon-wrapper"
          onClick={() => {
            setShowNotif(true);
            setUnreadCount(0);
          }}
        >
          <NavIcon icon={<FaBell />} />
          {unreadCount > 0 && <span className="notif-dot" />}
        </div>

        <NotificationSlide
          notifi={notifi}
          open={showNotif}
          onClose={() => setShowNotif(false)}
        />

        {/* PROFILE DROPDOWN */}
        <div ref={dropdownRef} style={{ position: "relative" }}>
          <NavIcon
            icon={<FaUser />}
            onClick={e => {
              e.stopPropagation();
              setDropdownOpen(o => !o);
            }}
          />

          {dropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                right: 0,
                background: "var(--card-bg, #fff)",
                border: "1px solid var(--border-color, #ddd)",
                borderRadius: 8,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                minWidth: 180,
                zIndex: 1000,
                overflow: "hidden",
              }}
            >
              <button
                className="dropdown-btn"
                onClick={() => {
                  navigate("/profile");
                  setDropdownOpen(false);
                }}
              >
                👤 View Profile
              </button>

              <button
                className="dropdown-btn"
                onClick={() => {
                  navigate("/saved");
                  setDropdownOpen(false);
                }}
              >
                💾 Saved
              </button>

              <button
                className="dropdown-btn"
                onClick={() => {
                  navigate("/settings");
                  setDropdownOpen(false);
                }}
              >
                ⚙️ Settings
              </button>

              <button
                className="dropdown-btn logout"
                onClick={handleLogout}
              >
                🚪 Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
