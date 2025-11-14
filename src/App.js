import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";

import seedPosts from "./data/posts.js";

export default function App() {
  // All posts live here. Children receive posts and simple helpers.
  const [posts, setPosts] = useState(seedPosts);

  function addPost({ title, content, author }) {
    const t = title?.trim();
    const c = content?.trim();
    if (!t || !c) return null;

    const nextId =
      posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;

    const newPost = {
      id: nextId,
      title: t,
      content: c,
      author: (author || "Anonymous").trim() || "Anonymous",
      date: new Date().toISOString().slice(0, 10),
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }

  function removePost(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="page">
          <Header firstPostId={posts[0]?.id} />
          <main className="container content">
            <Routes>
              <Route
                path="/"
                element={
                  <BlogPostsPage
                    posts={posts}
                    addPost={addPost}
                    removePost={removePost}
                  />
                }
              />
              <Route
                path="/post/:id"
                element={<IndividualPostPage posts={posts} />}
              />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
