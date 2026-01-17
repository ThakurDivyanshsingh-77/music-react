import React from "react";
import "../styles/filter.css";

export default function FilterBar({ artist, onArtistChange, artistOptions }) {
  return (
    <div className="filter-container">
      <label className="filter-label">🎶 Choose an Artist</label>
      <select
        className="dropdown-enhanced"
        value={artist}
        onChange={(e) => onArtistChange(e.target.value)}
      >
        <option value="">All Artists</option>
        {artistOptions.map((a, i) => (
          <option key={i} value={a}>{a}</option>
        ))}
      </select>
    </div>
  );
}
