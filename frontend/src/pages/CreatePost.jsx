import React, { useState } from "react";
import "./CreatePost.css";
import { usePosts } from "../contexts/PostsContext";
import { useNavigate } from "react-router-dom";

const CreatePost = ({ authorName, redirect = true }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const userName = authorName || localStorage.getItem("name") || "user";

  const handleImageChange = e => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePost = () => {
    if (!text.trim() && !image) return;
    addPost({
      title: text.substring(0, 120),
      body: text,
      image,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      author: {
        name: userName,
        handle: (userName || "user").toLowerCase(),
        avatar: null,
      },
    });
    setText("");
    setImage(null);
    if (redirect) navigate("/");
  };

  return (
    <div className="create-post-card">
      <div className="create-post-row">
        <div className="avatar">{userName.charAt(0)}</div>

        <textarea
          className="post-textarea"
          placeholder={`What's on your mind, ${userName}?`}
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </div>

      {image && (
        <div className="image-preview-wrapper">
          <img src={image} alt="Preview" className="post-image-preview" />
        </div>
      )}

      <div className="post-actions">
        <div className="action-icons">
          <label className="icon-button" title="Add photo">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="12.5"
                cy="11.5"
                r="2.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M21 15l-5-5-7 7-3-3-5 6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </label>
        </div>

        <button
          className="post-btn"
          onClick={handlePost}
          disabled={!text.trim() && !image}
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
