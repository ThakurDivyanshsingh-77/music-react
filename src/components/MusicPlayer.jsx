 import React from "react";
import "../styles/MusicPlayer.css";

export default function MusicPlayer({ tracks }) {
  if (!tracks || tracks.length === 0) {
    return (
      <div className="no-tracks">
        <h3>No songs found for this mood.</h3>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {tracks.map((track, i) => (
        <div key={i} className="music-card">
          <div className="card-header">
            <h3>{track.title}</h3>
            <p className="artist">{track.artist}</p>
          </div>
          <div className="card-body">
            <iframe
              src={track.url?.replace("open.spotify.com/track", "open.spotify.com/embed/track")}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen"
              title={track.title}
              className="spotify-embed"
            ></iframe>
          </div>
        </div>
      ))}
    </div>
  );
}
