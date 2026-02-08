import React from "react";
import { usePosts } from "../../contexts/PostsContext";
import PostCard from "./PostCard";
import CreatePost from "../../pages/CreatePost";

const Feed = () => {
  const { posts } = usePosts();

  return (
    <section className="feed">
      <CreatePost />
      {posts.map(p => (
        <PostCard key={p.id} post={p} />
      ))}
    </section>
  );
};

export default Feed;
