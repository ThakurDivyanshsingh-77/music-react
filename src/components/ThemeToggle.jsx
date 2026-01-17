import React from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/ThemeToggle.css";

const ThemeToggle = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <label className="theme-switch">
      <input
        type="checkbox"
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
      />
      <span className="slider">
        {darkMode ? "" : ""}
      </span>
    </label>
  );
};

export default ThemeToggle;
