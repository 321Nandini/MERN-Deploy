import React, { useState, useEffect } from "react";

// Pill-style theme switcher.
// Props:
// - checked: boolean (optional) - controlled state
// - onChange: function (optional) - called with new boolean when toggled
const Switcher12 = ({ checked, onChange }) => {
  const isControlled = typeof checked === "boolean";
  const [internalChecked, setInternalChecked] = useState(!!checked);

  useEffect(() => {
    if (isControlled) setInternalChecked(checked);
  }, [checked, isControlled]);

  const isChecked = isControlled ? checked : internalChecked;

  const toggle = () => {
    if (isControlled) {
      onChange && onChange(!checked);
    } else {
      setInternalChecked(s => {
        const next = !s;
        onChange && onChange(next);
        return next;
      });
    }
  };

  return (
    <button
      type="button"
      className={`theme-switch ${isChecked ? "on" : ""}`}
      onClick={toggle}
      aria-pressed={isChecked}
      aria-label={isChecked ? "Enable light mode" : "Enable dark mode"}
    >
      <span className="switch-track">
        <span className="switch-thumb" />
      </span>
    </button>
  );
};

export default Switcher12;
