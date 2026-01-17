import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content grid-footer">
        
        {/* BRAND */}
        <div className="footer__col">
          <h2 className="footer__brand">Vibe$PACE 🎧</h2>
          <p className="footer__text">
            Curated vibes for every emotion — play what your soul feels.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer__col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/songs">Songs</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/feedback">Feedback</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

         

        {/* CONTACT */}
        <div className="footer__col">
          <h3>Contact</h3>
          <ul>
            <li>Email: <a href="mailto:divyanshthakur.2251@gmail.com">divyanshthakur.2251@gmail.com</a></li>
            <li><a href="https://github.com/ThakurDivyanshsingh-77" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="https://instagram.com/__the.thakur__/" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://x.com/singhDivyansh77" target="_blank" rel="noreferrer">Twitter</a></li>
          </ul>
        </div>

      </div>

      <p className="footer__copy">
        © {new Date().getFullYear()} Mood Music. Built with 💜 by{" "}
        <a href="https://github.com/ThakurDivyanshsingh-77" target="_blank" rel="noreferrer">Divyansh</a>
      </p>
    </footer>
  );
};

export default Footer;
