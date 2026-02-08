import React, { createContext, useContext, useState, useEffect } from "react";

const PostsContext = createContext(null);

export const usePosts = () => useContext(PostsContext);

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);

  const API_BASE ="https://app.superx.blog";

  useEffect(() => {
  async function fetchPosts() {
    try {
      const res = await fetch(`${API_BASE}/api/posts`);
      if (!res.ok) throw new Error("Failed to fetch posts");

      const data = await res.json();

      setPosts(
        data.map(post => ({
          ...post,
          commentsList: post.commentsList || post.comments || [],
          likes: post.likes || 0,
          saved: post.saved || false,
        }))
      );
    } catch (err) {
      console.error(
        "Could not load posts from backend, using local defaults",
        err
      );
    }
  }

  fetchPosts();
}, []); // eslint-disable-line react-hooks/exhaustive-deps
 // eslint-disable-line react-hooks/exhaustive-deps

  // async function addPost(post) {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //   console.error("No token found, user not logged in");
  //   return;
  // }
  //   const defaultAuthor = { name: "user", handle: "user", avatar: null };
  //   const payload = {
  //     title: post.title || "",
  //     body: post.body || post.body || "",
  //     image: post.image || null,
  //     author: post.author || defaultAuthor,
  //   };

  //   try {
        
  //     const res = await fetch(`${API_BASE}/api/posts`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //        },
  //       body: JSON.stringify(payload),
  //     });
  //     console.log("res of post is ", res);
      
  //     if (!res.ok) throw new Error("Failed to save post");
  //     const saved = await res.json();
  //     setPosts(p => [saved, ...p]);
  //     return saved;
  //   } catch (err) {
  //     console.error("POST to backend failed, falling back to local add", err);
  //     setPosts(p => [
  //       {
  //         ...payload,
  //         id: Date.now().toString(),
  //         createdAt: new Date().toISOString(),
  //         likes: 0,
  //         comments: 0,
  //         commentsList: [],
  //         saved: false,
  //       },
  //       ...p,
  //     ]);
  //   }
  // }

async function addPost(post) {
  const token = localStorage.getItem("token");
  
  if (!token) {
    console.error("Authentication Error: No token found. Please log in.");
    // Optionally trigger a redirect to login here
    return;
  }

  const defaultAuthor = { name: "user", handle: "user", avatar: null };
  const payload = {
    title: post.title || "",
    body: post.body || "",
    image: post.image || null,
    author: post.author || defaultAuthor,
  };

  try {
    const res = await fetch(`${API_BASE}/api/posts`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, // Ensure your backend expects 'Bearer'
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `Server responded with ${res.status}`);
    }

    const savedPost = await res.json();
    setPosts(prevPosts => [savedPost, ...prevPosts]);
    return savedPost;

  } catch (err) {
    // This handles the "POST to backend failed" error
    console.warn("Backend sync failed, adding post locally:", err.message);
    
    const localPost = {
      ...payload,
      id: `local-${Date.now()}`,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      commentsList: [],
      saved: false,
    };

    setPosts(prevPosts => [localPost, ...prevPosts]);
    return localPost;
  }
}


  async function addComment(postId, text) {
     const token = localStorage.getItem("token");
  if (!text || !text.trim()) return;

  try {
    const res = await fetch(`${API_BASE}/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json",
         Authorization: `Bearer ${token}`,
       },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) throw new Error("Failed to save comment");

    const updated = await res.json();

    // ✅ normalize backend response
    setPosts(prev =>
      prev.map(p =>
        p.id === updated.id
          ? {
              ...updated,
              commentsList:
                updated.comments ||
                updated.commentsList ||
                [],
            }
          : p
      )
    );

    return updated;
  } catch (err) {
    console.error(
      "Failed to persist comment, falling back to local update",
      err
    );

    // ✅ fallback local update (NO backend)
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              comments: (post.comments || 0) + 1,
              commentsList: [
                ...(post.commentsList || []),
                {
                  id: Date.now().toString(),
                  text: text.trim(),
                  author: "user",
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : post
      )
    );
  }
}


  // Accept `isCurrentlySaved` from caller to avoid races with optimistic update
  async function toggleSave(postId, isCurrentlySaved) {
    // Optimistic update: toggle saved flag immediately
    setPosts(prev =>
      prev.map(post =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      )
    );

    // Use the provided current saved state to decide API action
    try {
      if (!isCurrentlySaved) {
        // currently not saved -> create saved record
        const post = posts.find(p => p.id === postId);
        const payload = {
          postId: postId,
          title: (post && post.title) || "",
          body: (post && post.body) || "",
          image: (post && post.image) || null,
          author: (post && post.author) || null,
        };
        const res = await fetch(`${API_BASE}/api/saved`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Failed to save post");
      } else {
        // currently saved -> remove
        const res = await fetch(`${API_BASE}/api/saved/${postId}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to unsave post");
      }
    } catch (err) {
      console.error("Failed to persist save toggle, reverting", err);
      // revert optimistic update
      setPosts(prev =>
        prev.map(p => (p.id === postId ? { ...p, saved: isCurrentlySaved } : p))
      );
      return false;
    }

    return true;
  }

  function deletePost(postId) {
    setPosts(prev => prev.filter(post => post.id !== postId));
  }

  function editPost(postId, updates) {
    setPosts(prev =>
      prev.map(post => (post.id === postId ? { ...post, ...updates } : post))
    );
  }

  return (
    <PostsContext.Provider
      value={{ posts, addPost, addComment, toggleSave, deletePost, editPost }}
    >
      {children}
    </PostsContext.Provider>
  );
};

export default PostsContext;
