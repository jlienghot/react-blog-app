import React, { useState } from "react";

export default function CommentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const n = name.trim();
    const t = text.trim();
    if (!n || !t) return;
    onAdd({ id: Date.now(), name: n, text: t });
    setName("");
    setText("");
  }

  return (
    <form className="form-stack" onSubmit={submit}>
      <input
        className="comment-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Your name"
      />
      <input
        className="comment-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        placeholder="Add a comment"
      />
      <button className="btn" type="submit">
        Submit
      </button>
    </form>
  );
}
