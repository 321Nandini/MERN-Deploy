// import React, { useEffect, useRef, useState } from "react";
// import CreatePost from "./CreatePost";
// import { usePosts } from "../contexts/PostsContext";
// import PostCard from "../components/post/PostCard";

// export default function ProfileSection({ open = false, onClose = () => {} }) {
//   const [coverSrc, setCoverSrc] = useState(
//     localStorage.getItem("coverImage") || "/cover.jpg"
//   );
//   const [profileSrc, setProfileSrc] = useState(
//     localStorage.getItem("profileImage") || "/p1.jpg"
//   );
//   const [name, setName] = useState(localStorage.getItem("name") || "user");
//   const [username, setUsername] = useState(
//     localStorage.getItem("username") || "user123"
//   );
//   const [bio, setBio] = useState(
//     localStorage.getItem("bio") || "Frontend Developer 💻"
//   );

//   const [editOpen, setEditOpen] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);

//   const menuRef = useRef(null);

//   // posts from global context
//   const { posts } = usePosts();

//   const userPosts = (posts || []).filter(
//     p =>
//       p.author && (p.author.name === username || p.author.handle === username)
//   );

//   useEffect(() => {
//     function handleOutside(e) {
//       if (menuRef.current && !menuRef.current.contains(e.target))
//         setMenuOpen(false);
//     }
//     document.addEventListener("click", handleOutside);
//     return () => document.removeEventListener("click", handleOutside);
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("profileImage", profileSrc);
//   }, [profileSrc]);

//   useEffect(() => {
//     localStorage.setItem("coverImage", coverSrc);
//   }, [coverSrc]);

//   function onCoverChange(e) {
//     const f = e.target.files && e.target.files[0];
//     if (!f) return;
//     const reader = new FileReader();
//     reader.onload = ev => setCoverSrc(ev.target.result);
//     reader.readAsDataURL(f);
//   }

//   function onProfileChange(e) {
//     const f = e.target.files && e.target.files[0];
//     if (!f) return;
//     const reader = new FileReader();
//     reader.onload = ev => setProfileSrc(ev.target.result);
//     reader.readAsDataURL(f);
//   }

//   function saveProfileEdits(newName, newUsername, newBio) {
//     setName(newName);
//     setUsername(newUsername);
//     setBio(newBio);
//     localStorage.setItem("name", newName);
//     localStorage.setItem("username", newUsername);
//     localStorage.setItem("bio", newBio);
//     setEditOpen(false);
//   }

//   return (
//     <div style={{ padding: "20px 0", minHeight: "100vh" }}>
//       <div
//         className="profile-container"
//         style={{ width: "100%", maxWidth: 935, margin: "0 auto" }}
//       >
//         <div className="cover-section">
//           <img src={coverSrc} alt="cover" className="cover-img" />
//           <label className="cover-btn">
//             <input
//               type="file"
//               accept="image/*"
//               onChange={onCoverChange}
//               style={{ display: "none" }}
//             />
//             <i className="fa-solid fa-pen-to-square"></i>
//           </label>

//           <div className="profile-pic">
//             <img src={profileSrc} id="profileImg" alt="" />
//             <label className="add-icon">
//               <input
//                 type="file"
//                 id="profileInput"
//                 accept="image/*"
//                 onChange={onProfileChange}
//                 style={{ display: "none" }}
//               />
//               +
//             </label>
//           </div>
//         </div>

//         <div className="user-row">
//           <div className="profile-info">
//             <p className="username">@{username}</p>
//             <p className="name">
//               {name}
//               <span id="verifiedBadge">✔️</span>
//             </p>
//             <p className="bio">{bio}</p>
//             <p className="hobby">Dancing ,Singing and Writing 💗</p>
//             <a href="https://instagram.com">https://instagram.com</a>
//           </div>

//           <div className="profile-stats">
//             <div>
//               <strong id="postCount">0</strong>
//               <span>Posts</span>
//             </div>
//             <div>
//               <strong>520</strong>
//               <span>Followers</span>
//             </div>
//           </div>
//         </div>

//         <div className="profile-buttons">
//           <button
//             type="button"
//             id="editProfileBtn"
//             onClick={() => setEditOpen(true)}
//           >
//             Edit Profile
//           </button>
//           <button type="button">Share Profile</button>

//           <div className="menu-wrapper" ref={menuRef}>
//             <i
//               className="fas fa-ellipsis-vertical"
//               id="menuToggle"
//               onClick={e => {
//                 e.stopPropagation();
//                 setMenuOpen(s => !s);
//               }}
//             ></i>

//             <div
//               className="menu-dropdown"
//               id="menuDropdown"
//               style={{ display: menuOpen ? "block" : undefined }}
//             >
//               <div className="menu-item" id="savedMenu">
//                 💾 Saved
//               </div>
//               <div
//                 className="menu-item"
//                 onClick={() => {
//                   setEditOpen(true);
//                   setMenuOpen(false);
//                 }}
//               >
//                 ⚙️ Follow Settings
//               </div>
//               <div className="menu-item" onClick={() => alert("Verified")}>
//                 ✔️ Verified Badge
//               </div>
//               <div className="menu-item" onClick={() => alert("Privacy")}>
//                 🔒 Privacy Center
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Create post card placed below Edit/Share buttons */}
//         <div style={{ padding: "20px 0" }}>
//           <CreatePost authorName={username} redirect={false} />
//         </div>

//         {/* Tabs and content placeholders (keep original classes so CSS works) */}
//         <div className="tabs">
//           <button className="tab active">
//             <i className="fas fa-th active"></i>
//           </button>
//           <button className="tab">
//             <i className="fas fa-clapperboard"></i>
//           </button>
//           <button className="tab">
//             <i className="fas fa-user-tag"></i>
//           </button>
//         </div>

//         <div id="posts" className="tab-content active">
//           <div className="posts-grid" id="postsGrid">
//             {userPosts.map(p => (
//               <PostCard key={p.id} post={p} />
//             ))}
//           </div>
//         </div>

//         {/* Edit modal uses CSS classes from your file */}
//         {editOpen && (
//           <div className="edit-profile-modal" style={{ display: "flex" }}>
//             <div className="modal-content">
//               <div className="modal-profile-pic">
//                 <img
//                   src={profileSrc}
//                   id="modalProfileImg"
//                   alt="Profile Picture"
//                 />
//                 <span className="modal-edit-pic">Edit Picture</span>
//                 <input
//                   type="file"
//                   id="modalProfileInput"
//                   accept="image/*"
//                   onChange={onProfileChange}
//                   style={{ display: "none" }}
//                 />
//               </div>

//               <div className="modal-form">
//                 <label>Name</label>
//                 <input
//                   type="text"
//                   id="modalName"
//                   value={name}
//                   onChange={e => setName(e.target.value)}
//                 />

//                 <label>Username</label>
//                 <input
//                   type="text"
//                   id="modalUsername"
//                   value={username}
//                   onChange={e => setUsername(e.target.value)}
//                 />

//                 <label>Bio</label>
//                 <textarea
//                   id="modalBio"
//                   value={bio}
//                   onChange={e => setBio(e.target.value)}
//                 ></textarea>

//                 <label>Hobby</label>
//                 <input type="text" id="modalHobby" placeholder="Hobby" />

//                 <label>Other Links</label>
//                 <input type="text" id="modalLinks" placeholder="https://..." />
//               </div>

//               <div className="modal-buttons">
//                 <button
//                   id="saveProfileBtn"
//                   onClick={() => saveProfileEdits(name, username, bio)}
//                 >
//                   Save
//                 </button>
//                 <button
//                   id="cancelProfileBtn"
//                   onClick={() => setEditOpen(false)}
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useRef, useState } from "react";
import CreatePost from "./CreatePost";
import { usePosts } from "../contexts/PostsContext";
import { useAuth } from "../contexts/AuthContext";
import PostCard from "../components/post/PostCard";
export default function ProfileSection({
  open = false,
  onClose = () => {},
  profile, // ✅ backend user profile
}) {
  // =========================
  // STATE (NO UI CHANGE)
  // =========================
    const { user } = useAuth();
  const [coverSrc, setCoverSrc] = useState("/cover.jpg");
  const [profileSrc, setProfileSrc] = useState("/p1.jpg");
  const [name, setName] = useState("");
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState("");

  const [editOpen, setEditOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
 

  // =========================
  // POSTS
  // =========================
  const { posts } = usePosts();

  const userPosts = (posts || []).filter(
    p =>
      p.author &&
      (p.author.name === username || p.author.handle === username)
  );

  // =========================
  // LOAD PROFILE FROM BACKEND
  // =========================
  useEffect(() => {
    if (!profile) return;

    setName(profile.name || profile.username || "");
    setUsername(profile.username || "");
    setBio(profile.bio || "");
    setProfileSrc(profile.avatar || "/p1.jpg");
    setCoverSrc(profile.cover || "/cover.jpg");
  }, [profile]);

  // =========================
  // CLICK OUTSIDE MENU
  // =========================
  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, []);

  // =========================
  // IMAGE HANDLERS (PREVIEW)
  // =========================
  function onCoverChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => setCoverSrc(ev.target.result);
    reader.readAsDataURL(f);
  }

  function onProfileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => setProfileSrc(ev.target.result);
    reader.readAsDataURL(f);
  }

  // =========================
  // SAVE EDITS (LOCAL UI ONLY)
  // =========================
  function saveProfileEdits(newName, newUsername, newBio) {
    setName(newName);
    setUsername(newUsername);
    setBio(newBio);
    setEditOpen(false);
  }

  // =========================
  // RENDER (UNCHANGED)
  // =========================
  return (
    <div style={{ padding: "20px 0", minHeight: "100vh" }}>
      <div
        className="profile-container"
        style={{ width: "100%", maxWidth: 935, margin: "0 auto" }}
      >
        {/* COVER */}
        <div className="cover-section">
          <img src={coverSrc} alt="cover" className="cover-img" />
          <label className="cover-btn">
            <input
              type="file"
              accept="image/*"
              onChange={onCoverChange}
              style={{ display: "none" }}
            />
            <i className="fa-solid fa-pen-to-square"></i>
          </label>

          <div className="profile-pic">
            <img src={profileSrc} id="profileImg" alt="" />
            <label className="add-icon">
              <input
                type="file"
                accept="image/*"
                onChange={onProfileChange}
                style={{ display: "none" }}
              />
              +
            </label>
          </div>
        </div>

        {/* USER INFO */}
        <div className="user-row">
          <div className="profile-info">
            <p className="username">@{username}</p>
            <p className="name">
              {name}
              <span id="verifiedBadge">✔️</span>
            </p>
            <p className="bio">{bio}</p>
            <p className="hobby">Dancing ,Singing and Writing 💗</p>
            <a href="https://instagram.com">https://instagram.com</a>
          </div>

          <div className="profile-stats">
            <div>
              <strong>{userPosts.length}</strong>
              <span>Posts</span>
            </div>
            <div>
              <strong>520</strong>
              <span>Followers</span>
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="profile-buttons">
          <button onClick={() => setEditOpen(true)}>Edit Profile</button>
          <button>Share Profile</button>

          <div className="menu-wrapper" ref={menuRef}>
            <i
              className="fas fa-ellipsis-vertical"
              onClick={e => {
                e.stopPropagation();
                setMenuOpen(s => !s);
              }}
            ></i>

            <div
              className="menu-dropdown"
              style={{ display: menuOpen ? "block" : undefined }}
            >
              <div className="menu-item">💾 Saved</div>
              <div
                className="menu-item"
                onClick={() => {
                  setEditOpen(true);
                  setMenuOpen(false);
                }}
              >
                ⚙️ Follow Settings
              </div>
              <div className="menu-item">✔️ Verified Badge</div>
              <div className="menu-item">🔒 Privacy Center</div>
            </div>
          </div>
        </div>

        {/* CREATE POST */}
        <div style={{ padding: "20px 0" }}>
          <CreatePost authorName={username} redirect={false} />
        </div>

        {/* POSTS GRID */}
        <div className="tabs">
          <button className="tab active">
            <i className="fas fa-th active"></i>
          </button>
          <button className="tab">
            <i className="fas fa-clapperboard"></i>
          </button>
          <button className="tab">
            <i className="fas fa-user-tag"></i>
          </button>
        </div>

        <div className="tab-content active">
          <div className="posts-grid">
            {userPosts.map(p => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </div>

        {/* EDIT MODAL */}
        {editOpen && (
          <div className="edit-profile-modal" style={{ display: "flex" }}>
            <div className="modal-content">
              <div className="modal-profile-pic">
                <img src={profileSrc} alt="Profile" />
                <span className="modal-edit-pic">Edit Picture</span>
              </div>

              <div className="modal-form">
                <label>Name</label>
                <input value={name} onChange={e => setName(e.target.value)} />

                <label>Username</label>
                <input
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />

                <label>Bio</label>
                <textarea value={bio} onChange={e => setBio(e.target.value)} />
              </div>

              <div className="modal-buttons">
                <button
                  onClick={() => saveProfileEdits(name, username, bio)}
                >
                  Save
                </button>
                <button onClick={() => setEditOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
