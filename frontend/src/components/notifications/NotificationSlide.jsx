import NotificationItem from "./NotificationItem";

const NotificationSlide = ({ open, onClose, notifi }) => {
  return (
    <>
      {/* Overlay */}
      {open && <div className="notif-overlay" onClick={onClose} />}

      {/* Slide panel */}
      <aside className={`notif-slide ${open ? "open" : ""}`}>
        <header className="notif-header">
          <h3>Notifications</h3>
        </header>

        <div className="notif-list">
          <NotificationItem
            user="Khushi"
            text="liked your post ❤️"
            time="2m"
          />
          <NotificationItem
            user="Ananya"
            text="started following you"
            time="10m"
          />
          <NotificationItem
            user="Ayaan"
            text="commented on your post"
            time="1h"
          />
        </div>
      </aside>
    </>
  );
};

export default NotificationSlide;
