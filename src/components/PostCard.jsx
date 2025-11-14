import React, { useState } from "react";
import CommentForm from "./CommentForm.jsx";

export default function PostCard({ post }) {
  const [comments, setComments] = useState(post.comments || []);

  function addComment(newComment) {
    setComments((prev) => [...prev, newComment]);
  }

  return (
    <article className="post-card">
      <h2 className="post-title">{post.title}</h2>
      <p className="post-content">{post.content}</p>

      <div className="meta">
        <div>
          <b>Author:</b> {post.author}
        </div>
        <div>
          <b>Date:</b> {post.date}
        </div>
      </div>

      <section className="comments">
        <h3>Comments</h3>

        <CommentForm onAdd={addComment} />

        {comments.length === 0 ? (
          <p className="muted">No comments yet. Be the first to comment!</p>
        ) : (
          <ul>
            {comments.map((c) => (
              <li key={c.id}>
                <b>{c.name}:</b> {c.text}
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}
