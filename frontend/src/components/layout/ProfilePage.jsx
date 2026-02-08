import React, { useEffect, useRef, useState } from "react";
import ProfileSection from "../../pages/ProfileSection";

export default function ProfilePage() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">MyApp</div>

        <div className="profile-actions">
          <div className="profile-button" ref={dropdownRef}>
            <button
              className="avatar-btn"
              onClick={e => {
                e.stopPropagation();
                setDropdownOpen(s => !s);
              }}
            >
              <img
                src={localStorage.getItem("profileImage") || "/p1.jpg"}
                alt="avatar"
                className="avatar-img"
              />
            </button>

            {dropdownOpen && (
              <ul className="avatar-dropdown">
                <li>
                  <button
                    onClick={() => {
                      setPanelOpen(true);
                      setDropdownOpen(false);
                    }}
                  >
                    View Profile
                  </button>
                </li>
                <li>
                  <button onClick={() => alert("Saved clicked")}>Saved</button>
                </li>
                <li>
                  <button onClick={() => alert("Settings clicked")}>
                    Settings
                  </button>
                </li>
                <li>
                  <button onClick={() => alert("Sign out")}>Sign out</button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </header>

      <main>
        <div style={{ padding: 20 }}>
          <h2>Welcome — click your profile avatar to open menu</h2>
        </div>
      </main>

      <ProfileSection open={panelOpen} onClose={() => setPanelOpen(false)} />
    </div>
  );
}
