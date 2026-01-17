import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentArtist, setCurrentArtist] = useState(0);
  const [currentMood, setCurrentMood] = useState("happy");

  const artists = [
    {
      name: "Arayn The lekhak",
      genre: "Pop",
      image: "/image/aryan.jpg",
      followers: "48.2M",
    },
    {
      name: "Masoom Sharma",
      genre: "Desi",
      image:
        "https://i.pinimg.com/736x/b0/67/fe/b067fe74bc64f36740b819242899cd16.jpg",
      followers: "42.1M",
    },
    {
      name: "Karan aujla",
      genre: "Alternative",
      image:
        " https://i.pinimg.com/736x/e2/62/69/e262696f9d27e5232574cb56fece699d.jpg",
      followers: "38.7M",
    },
  ];

  const moods = [
    { name: "Happy", emoji: "😊", color: "#FFD700", tracks: 1243 },
    { name: "Chill", emoji: "🌊", color: "#87CEEB", tracks: 892 },
    { name: "Energetic", emoji: "⚡", color: "#FF6B6B", tracks: 1567 },
    { name: "Sad", emoji: "💙", color: "#6B73FF", tracks: 654 },
    { name: "Romantic", emoji: "💕", color: "#FF69B4", tracks: 987 },
  ];

  const trendingTracks = [
    {
      title: "Khwahish",
      artist: "Aryan The lekhak",
      plays: "2.1B",
      duration: "3:20",
    },
    {
      title: "Flowers",
      artist: "Miley Cyrus",
      plays: "1.8B",
      duration: "3:12",
    },
    {
      title: "Anti-Hero",
      artist: "Taylor Swift",
      plays: "1.5B",
      duration: "3:21",
    },
    {
      title: "As It Was",
      artist: "Harry Styles",
      plays: "1.3B",
      duration: "2:47",
    },
  ];

  const userStats = {
    totalListeningTime: "127h 34m",
    favoriteGenre: "Pop",
    topArtist: "Arayn The lekhak",
    streakDays: 23,
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentArtist((prev) => (prev + 1) % artists.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [artists.length]);

  return (
    <div className="home-container">
      {/* Hero Section - Enhanced */}
      <section className={`hero ${scrolled ? "scrolled-bg" : ""}`}>
        <div className="particles">
          {Array.from({ length: 30 }).map((_, i) => (
            <span key={i} style={{ "--i": Math.random() }} />
          ))}
        </div>

        <header className="hero__content">
          <div className="hero__badge">
            <span className="badge-text">✨ AI-Powered Music Discovery</span>
          </div>

          <h1 className="hero__title">
            <span className="title-line">Find Your</span>
            <span className="gradient-text">Perfect Vibe</span>
            <span className="title-line">With Vibe$PACE</span>
          </h1>

          <p className="hero__subtitle">
            <span className="subtitle-highlight">
              🎯 2.3M+ tracks analyzed • 🎭 6 mood categories • ⚡ Real-time
              recommendations
            </span>
            <br />
            <span className="subtitle-main">
              Experience music like never before. Our AI curates personalized
              playlists that sync with your emotions, energy levels, and daily
              moments. From sunrise motivation to midnight chill - we've got
              your soundtrack.
            </span>
          </p>

          <div className="hero__features">
            <div className="feature-pill">
              <span className="feature-icon">🧠</span>
              <span>AI Mood Detection</span>
            </div>
            <div className="feature-pill">
              <span className="feature-icon">🎵</span>
              <span>Smart Playlists</span>
            </div>
            <div className="feature-pill">
              <span className="feature-icon">⚡</span>
              <span>Instant Sync</span>
            </div>
          </div>

          <div className="hero__cta">
            <Link to="/songs">
              <button className="cta-primary">
                <span className="cta-icon">🚀</span>
                <span className="cta-text">Start Your Journey</span>
                <span className="cta-arrow">→</span>
              </button>
            </Link>
          </div>

          <div className="hero__stats">
            <div className="stat-item">
              <span className="stat-number">2.3M+</span>
              <span className="stat-label">Tracks Analyzed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">47K+</span>
              <span className="stat-label">Happy Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Accuracy Rate</span>
            </div>
          </div>
        </header>

        <div className="scroll-down">
          <span />
        </div>
      </section>

      {/* Mood-Based Discovery Section */}
      <section className="mood-discovery">
        <h2 className="section-title">Find Your Vibe</h2>
        <div className="mood-grid">
          {moods.map((mood) => (
            <div
              key={mood.name}
              className="mood-card"
              style={{ backgroundColor: mood.color + "20" }}
              onClick={() => setCurrentMood(mood.name)}
            >
              <div className="mood-emoji">{mood.emoji}</div>
              <h3>{mood.name}</h3>
              <p>{mood.tracks} tracks</p>
              <div className="mood-overlay">
                <span>Discover {mood.name} music</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Tracks Section */}
      <section className="trending-section">
        <h2 className="section-title">🔥 Trending Now</h2>
        <div className="trending-grid">
          {trendingTracks.map((track, index) => (
            <div key={index} className="trending-card">
              <div className="track-number">{index + 1}</div>
              <div className="track-info">
                <h4>{track.title}</h4>
                <p>{track.artist}</p>
                <span className="plays">{track.plays} plays</span>
              </div>
              <div className="track-duration">{track.duration}</div>
              <button className="play-btn">▶</button>
            </div>
          ))}
        </div>
      </section>

      {/* Artist Spotlight */}
      <section className="artist-spotlight">
        <h2 className="section-title">🎤 Artist Spotlight</h2>
        <div className="spotlight-container">
          <div className="artist-card">
            <div className="artist-image">
              <img
                src={artists[currentArtist].image}
                alt={artists[currentArtist].name}
              />
            </div>
            <div className="artist-info">
              <h3>{artists[currentArtist].name}</h3>
              <p className="genre">{artists[currentArtist].genre}</p>
              <p className="followers">
                {artists[currentArtist].followers} followers
              </p>
              <button
                className="follow-btn"
                onClick={() => window.open("https://www.instagram.com/whatif.aryann?utm_source=ig_web_button_share_sheet&igsh=anZ1aHMwcXVhMzly", "_blank")}
              >
                Follow
              </button>
            </div>
          </div>
          <div className="spotlight-dots">
            {artists.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentArtist ? "active" : ""}`}
                onClick={() => setCurrentArtist(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* User Stats Dashboard */}
      <section className="stats-dashboard">
        <h2 className="section-title">📊 Your Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <h3>{userStats.totalListeningTime}</h3>
              <p>Total Listening Time</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎵</div>
            <div className="stat-info">
              <h3>{userStats.favoriteGenre}</h3>
              <p>Favorite Genre</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👑</div>
            <div className="stat-info">
              <h3>{userStats.topArtist}</h3>
              <p>Top Artist</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-info">
              <h3>{userStats.streakDays} days</h3>
              <p>Listening Streak</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-btn" title="Play Random">
          🎲
        </button>
        <button className="action-btn" title="Add to Playlist">
          ➕
        </button>
        <button className="action-btn" title="Share">
          📤
        </button>
        <button className="action-btn" title="Settings">
          ⚙️
        </button>
      </div>
    </div>
  );
};

export default Home;
