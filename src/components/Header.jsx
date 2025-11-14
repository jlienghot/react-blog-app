import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

export default function Header({ firstPostId }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">John-Paul's Blog Party</div>

        <nav className="nav">
          <Link to="/">Home</Link>
          {firstPostId ? <Link to={`/post/${firstPostId}`}>Latest Post</Link> : null}
          <Link to="/contact">Contact</Link>

          <button onClick={toggleTheme} className="btn btn-outline">
            Toggle {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </nav>
      </div>
    </header>
  );
}
