import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">ℹ️ About VibeSpace</h1>

      {/* Uiverse Typewriter Animation */}
      <div className="typewriter-wrapper">
        <div className="typewriter">
          <div className="slide"><i></i></div>
          <div className="paper"></div>
          <div className="keyboard"></div>
        </div>
      </div>

      <p className="about-paragraph">
        Welcome to <strong>VibeSpace</strong> – your personalized music experience!
        We believe that music should match your mood, and that's exactly what this app does.
      </p>

      <div className="about-section">
        <h2>🎯 <span className="section-title">Features:</span></h2>
        <ul>
          <li>Select music based on your current mood (e.g., Happy, Sad, Energetic, Romantic).</li>
          <li>Filter songs by genre or your favorite Hindi artists.</li>
          <li>Dark mode toggle for a comfortable listening experience at night.</li>
          <li>Spotify integration for quick access to your favorite songs.</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>👨‍💻 <span className="section-title">About the Developer:</span></h2>
        <p>
          This app was built as a fun side project to combine React, Tailwind CSS, and a love for music.
          It's designed to be easily extendable — feel free to add new moods, songs, or artists!
        </p>
      </div>

      <p className="about-footer">
        ✨ Keep exploring, keep feeling, and keep listening 🎧
      </p>
    </div>
  );
};

export default About;
