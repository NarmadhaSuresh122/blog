// components/Blog.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

const Blog = () => {
  const posts = [
    { id: 1, title: "🚀 Launching My New Project", desc: "Today I launched a new side project..." },
    { id: 2, title: "📚 How I Stay Productive", desc: "I’ve been using Notion and Pomodoro..." },
    { id: 3, title: "💻 Learning React: My Journey", desc: "From JSX to Hooks, here's what I’ve learned..." }
  ];

  return (
    <main className="blog">
      {posts.map((post) => (
        <Link key={post.id} to={`/post/${post.id}`} className="post-link">
          <article className="post">
            <h2>{post.title}</h2>
            <p>{post.desc}</p>
          </article>
        </Link>
      ))}
    </main>
  );
};

export default Blog;
