import React from "react";

const icons = [
  { id: "homeIcon", icon: "fa-house", active: true },
  { id: "plusIcon", icon: "fa-plus" },
  { id: "videoIcon", icon: "fa-circle-play" },
  { id: "commentIcon", icon: "fa-comment-dots" },
  { id: "notificationIcon", icon: "fa-bell" },
  { id: "userIcon", icon: "fa-user", profile: true },
];

const NavIcons = () => (
  <div className="nav-icons">
    {icons.map(item => (
      <a
        key={item.id}
        href="#"
        id={item.id}
        className={`${item.profile ? "profile-icon" : "icon"} ${
          item.active ? "active" : ""
        }`}
      >
        <i className={`fa ${item.icon}`} aria-hidden="true"></i>
      </a>
    ))}
  </div>
);

export default NavIcons;
