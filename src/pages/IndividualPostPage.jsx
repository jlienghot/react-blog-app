import React from "react";
import { useParams } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";

export default function IndividualPostPage({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id, 10));

  if (!post) return <p>Post not found!</p>;
  return <PostCard post={post} />;
}
