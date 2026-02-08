const NotificationItem = ({ user, text, time }) => {
  return (
    <div className="notif-item">
      <div className="notif-avatar">{user[0]}</div>

      <div className="notif-content">
        <p>
          <strong>{user}</strong> {text}
        </p>
        <span className="notif-time">{time}</span>
      </div>
    </div>
  );
};

export default NotificationItem;
