 import React from "react";
import "../styles/Profile.css";
import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa";
import myPhoto from "../assets/dw.jpg"; // import image

const Profile = () => {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src={myPhoto} // use your imported photo
          alt="Profile"
          className="profile-avatar"
        />
        <h2 className="profile-name">Divyansh Singh</h2>
        <p className="profile-email">divyanshthakur.2251@email.com</p>
        <p className="profile-bio">
          React Developer & Music Lover 🎧 | Exploring VibeSpace
        </p>
         

        {/* Social Buttons */}
        <div className="social-icons-spotlight">
          {/* Facebook */}
          <a
            href=" https://www.facebook.com/share/1EGAGJ1Crj/"
            target="_blank"
            rel="noopener noreferrer"
            className="light-button facebook"
          >
            <button className="bt">
              <div className="light-holder">
                <div className="dot"></div>
                <div className="light"></div>
              </div>
              <div className="button-holder">
                <FaFacebookF className="socialSvg" />
                <span>Facebook</span>
              </div>
            </button>
          </a>

          {/* GitHub */}
          <a
            href=" https://github.com/ThakurDivyanshsingh-77"
            target="_blank"
            rel="noopener noreferrer"
            className="light-button github"
          >
            <button className="bt">
              <div className="light-holder">
                <div className="dot"></div>
                <div className="light"></div>
              </div>
              <div className="button-holder">
                <FaGithub className="socialSvg" />
                <span>GitHub</span>
              </div>
            </button>
          </a>

          {/* Instagram */}
          <a
            href=" https://www.instagram.com/__the.thakur__?igsh=MTA4b3Z5Ynh4d2cwdg=="
            target="_blank"
            rel="noopener noreferrer"
            className="light-button instagram"
          >
            <button className="bt">
              <div className="light-holder">
                <div className="dot"></div>
                <div className="light"></div>
              </div>
              <div className="button-holder">
                <FaInstagram className="socialSvg" />
                <span>Instagram</span>
              </div>
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Profile;
