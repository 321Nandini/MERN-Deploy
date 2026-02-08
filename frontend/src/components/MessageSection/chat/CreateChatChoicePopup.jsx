const CreateChatChoicePopup = ({
  isOpen,
  onClose,
  onOneToOne,
  onGroup,
}) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay" style={{ display: "flex" }}>
      <div className="popup-box">
        <h3>Create</h3>

        <div className="choice-buttons">
          <button onClick={ onOneToOne}>
            👤 1–1 Chat
          </button>

          <button onClick={onGroup}>
            👥 Group Chat
          </button>
        </div>

        <button className="cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};


export default CreateChatChoicePopup;