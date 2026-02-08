import React from "react";
import Switcher12 from "./Switcher12";

const NavIcon = ({
  icon,
  active = false,
  onClick,
  isThemeToggle = false,
  checked,
  onChange,
}) => {
  if (isThemeToggle) {
    return (
      <div className="nav-theme-toggle" onClick={onClick}>
        <Switcher12 checked={checked} onChange={onChange} />
      </div>
    );
  }

  return (
    <button className={`nav-icon ${active ? "active" : ""}`} onClick={onClick}>
      {icon}
    </button>
  );
};

export default NavIcon;
