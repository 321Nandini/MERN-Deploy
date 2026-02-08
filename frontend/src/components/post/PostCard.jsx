import React, { useState } from "react";
import { FaHeart, FaRegHeart, FaComment } from "react-icons/fa";
import { FiBookmark, FiMoreVertical, FiEdit2 } from "react-icons/fi";
import { FaTrash } from "react-icons/fa";
import { usePosts } from "../../contexts/PostsContext";
import "./PostCard.css"; 

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes || 0);
  const [notification,setNotification]=useState(null);
  function formatTime(iso) {
    if (!iso) return "";

    const then = new Date(iso);
    const now = new Date();

    const diffSec = Math.floor((now - then) / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr / 24);

    if (diffSec < 60) return "Just now";

    if (diffMin < 60) return `${diffMin} min${diffMin > 1 ? "s" : ""}`;

    if (diffHr < 24) return `${diffHr} hr${diffHr > 1 ? "s" : ""}`;

    if (diffDay === 1) {
      return `Yesterday at ${then.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}`;
    }

    if (now.getFullYear() === then.getFullYear()) {
      return (
        then.toLocaleDateString([], {
          month: "short",
          day: "numeric",
        }) +
        " at " +
        then.toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    }

    return then.toLocaleDateString([], {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

  async function toggleLike() {
    setLiked(s => !s);
    try {
      const res = await fetch(`${API_BASE}/api/posts/${post.id}/like`, {
        method: "POST",
      });
      if (!res.ok) throw new Error("Like failed");
      const updated = await res.json();
      setLikes(updated.likes || likes + 1);
    } catch (e) {
      
      setLiked(s => !s);
      console.error("Failed to like post", e);
     
      setLikes(l => l + 1);
    }
  }

  function share() {
    try {
      navigator.clipboard.writeText(window.location.href + `#/post/${post.id}`);
      alert("Post link copied to clipboard");
    } catch (e) {
      
      alert(
        "Copy this URL to share: " +
          (window.location.href + `#/post/${post.id}`)
      );
    }
  }

  const { addComment, toggleSave } = usePosts();

  const { deletePost, editPost } = usePosts();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleDelete() {
    const ok = window.confirm("Delete this post?");
    if (!ok) return;
    deletePost(post.id);
  }

  function handleEdit() {
    const newBody = window.prompt("Edit post text:", post.body || "");
    if (newBody === null) {
      setMenuOpen(false);
      return; // cancelled
    }
    editPost(post.id, { body: newBody });
    setMenuOpen(false);
  }

  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmitComment(e) {
    e && e.preventDefault();
    const text = (commentText || "").trim();
    if (!text) return;
    setSubmitting(true);
    try {
      await addComment(post.id, text);
      setCommentText("");
      setShowCommentInput(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  function handleToggleSave() {
    
    if (saving) return;
    (async () => {
      setSaving(true);
      try {
        await toggleSave(post.id, !!post.saved);
      } finally {
        setSaving(false);
      }
    })();
  }

 return (
  <article className="post-card">
    {/* HEADER */}
    {post.author && (
      <div className="post-header">
        <div className="author-left">
          <div className="author-avatar">
            {post.author.avatar ? (
              <img src={post.author.avatar} alt={post.author.name} />
            ) : (
              <div className="author-initial">
                {post.author.name?.charAt(0) || "U"}
              </div>
            )}
          </div>

          <div className="author-info">
            <span className="author-name">{post.author.name}</span>
            <span className="author-meta">
              @{post.author.handle} · {formatTime(post.createdAt)}
            </span>
          </div>
        </div>

        <div className="post-menu-wrapper">
          <button
            className="icon-btn"
            onClick={() => setMenuOpen(s => !s)}
          >
            <FiMoreVertical />
          </button>

          {menuOpen && (
            <div className="post-menu">
              <button onClick={handleEdit}>
                <FiEdit2 /> Edit
              </button>
              <button className="danger" onClick={handleDelete}>
                <FaTrash /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
    )}

    {/* BODY */}
    {post.body && <p className="post-text">{post.body}</p>}

    {/* IMAGE */}
    {post.image && (
      <div className="post-image-wrapper">
        <img src={post.image} alt="post" />
      </div>
    )}

    {/* ACTIONS */}
  <footer className="post-actions">
  {/* LEFT SIDE */}
  <div className="actions-left">
    <div className="like-section">
      <button
        className={`icon-btn ${liked ? "liked" : ""}`}
        onClick={toggleLike}
      >
        {liked ? <FaHeart /> : <FaRegHeart />}
      </button>
      <span className="like-count">{likes}</span>
    </div>

    <button
      className="icon-btn"
      onClick={() => setShowCommentInput(s => !s)}
    >
      <FaComment />
    </button>
  </div>

  {/* RIGHT SIDE */}
  <button
    className={`icon-btn ${post.saved ? "saved" : ""}`}
    onClick={handleToggleSave}
  >
    <FiBookmark />
  </button>
</footer>




    {/* STATS
    <div className="post-stats">
      {likes} {likes === 1 ? "like" : "likes"}
    </div> */}

    {/* COMMENTS */}
    {showCommentInput && (
      <form className="comment-form" onSubmit={handleSubmitComment}>
        <input
          placeholder="Write a comment…"
          value={commentText}
          onChange={e => setCommentText(e.target.value)}
        />
        <button disabled={submitting}>
          {submitting ? "..." : "Post"}
        </button>
      </form>
    )}
  </article>
);

};

export default PostCard;
