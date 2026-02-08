import React from "react";

const AddGroupButton = ({ onClick }) => {
  return (
    <button
      className="add-btn"
      onClick={onClick}
      title="Create Group"
    >
      +
    </button>
  );
};

export default AddGroupButton;
