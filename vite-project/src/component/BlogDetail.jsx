// components/BlogDetail.jsx
import React from "react";
import { useParams } from "react-router-dom";
import "./BlogDetail.css";

const BlogDetail = () => {
  const { id } = useParams();

  const blogContent = {
    1: {
      title: "🚀 Launching My New Project",
      content: "Here are all the details about my new AI + Education project. It started with an idea and grew into something real..."
    },
    2: {
      title: "📚 How I Stay Productive",
      content: "Here’s how I use Notion templates, time blocking, and Pomodoro to stay on track every day."
    },
    3: {
      title: "💻 Learning React: My Journey",
      content: "I started learning React with basic JSX, then moved to components, state, props, and now I’m exploring hooks!"
    }
  };

  const post = blogContent[id];

  if (!post) return <p style={{ padding: "20px" }}>Post not found.</p>;

  return (
    <div className="blog-detail">
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  );
};

export default BlogDetail;
