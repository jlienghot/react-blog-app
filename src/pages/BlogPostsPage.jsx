import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function BlogPostsPage({ posts, addPost, removePost }) {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    const created = addPost({ title, content, author });
    if (created) {
      setTitle("");
      setAuthor("");
      setContent("");
      nav(`/post/${created.id}`); // jump to the new post
    }
  }

  return (
    <div>
      <h1>Blog Posts</h1>

      {/* Add Post */}
      <div className="post-card" style={{ marginBottom: "1rem" }}>
        <h3>Create a new post</h3>
        <form onSubmit={handleAdd} className="form-stack">
          <input
            className="comment-input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="comment-input"
            placeholder="Author (optional)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <input
            className="comment-input"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="btn" type="submit">
            Add Post
          </button>
        </form>
      </div>

      {/* List Posts */}
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id} className="post-card">
            <h2 className="post-title">
              <Link to={`/post/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.content.substring(0, 120)}...</p>

            <div className="meta">
              <span>
                <b>Author:</b> {post.author}
              </span>
              <span>
                <b>Date:</b> {post.date}
              </span>
            </div>

            <div style={{ marginTop: ".5rem", display: "flex", gap: ".5rem" }}>
              <Link to={`/post/${post.id}`} className="btn btn-outline">
                Open
              </Link>
              <button
                className="btn btn-outline"
                onClick={() => removePost(post.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
