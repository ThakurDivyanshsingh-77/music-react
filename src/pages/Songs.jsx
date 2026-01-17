import React, { useState, useEffect } from "react";
import FilterBar from "../components/FilterBar";
import MusicPlayer from "../components/MusicPlayer";
import ThemeToggle from "../components/ThemeToggle";
import { musicData } from "../data/music";
import moods from "../data/moods";
import { useTheme } from "../context/ThemeContext";
import { searchSpotifySongs } from "../spotifyApi";
import "../styles/song.css";

const Songs = () => {
  const [genre, setGenre] = useState("");
  const [artist, setArtist] = useState("");
  const [selectedMood, setSelectedMood] = useState("Happy");
  const [searchTerm, setSearchTerm] = useState("");
  const [spotifyResults, setSpotifyResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [isSpotifySearch, setIsSpotifySearch] = useState(false);

  const { darkMode } = useTheme();

  const allTracks = Object.values(musicData).flat();
  const genreOptions = [...new Set(allTracks.map((track) => track.genre))];
  const artistOptions = [...new Set(allTracks.map((track) => track.artist))];

  // Debounced search function
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.trim()) {
        performSpotifySearch(searchTerm);
      } else {
        setSpotifyResults([]);
        setIsSpotifySearch(false);
        setSearchError(null);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const performSpotifySearch = async (query) => {
    setIsSearching(true);
    setSearchError(null);
    setIsSpotifySearch(true);
    
    try {
      const results = await searchSpotifySongs(query);
      setSpotifyResults(results);
    } catch (error) {
      console.error("Spotify search error:", error);
      setSearchError("Failed to search Spotify. Please try again.");
      setSpotifyResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Filtering logic for local data
  const filteredLocalTracks = allTracks.filter((track) => {
    const matchesMood = track.mood === selectedMood;
    const matchesGenre = genre === "" || track.genre === genre;
    const matchesArtist = artist === "" || track.artist === artist;
    return matchesMood && matchesGenre && matchesArtist;
  });

  // Determine which tracks to display
  const displayTracks = isSpotifySearch && searchTerm 
    ? spotifyResults 
    : filteredLocalTracks;

  const currentMood = moods.find((m) => m.name === selectedMood);
  const themeColor = currentMood?.color || "#fff";

  return (
    <div
      className={`song-container ${darkMode ? "dark" : "light"}`}
      style={{
        backgroundColor: themeColor,
        transition: "background-color 0.5s ease-in-out",
      }}
    >
      <div className="song-header">
        <h1 className="song-title">🎧 Mood Music Player</h1>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
          <ThemeToggle />
        </div>
      </div>

      {/* Mood Buttons */}
      <div className="mood-buttons">
        {moods.map((mood) => (
          <button
            key={mood.name}
            onClick={() => {
              setSelectedMood(mood.name);
              setSearchTerm(""); // Clear search when changing mood
              setIsSpotifySearch(false);
            }}
            className={`mood-button ${mood.name === selectedMood ? "selected" : ""}`}
            style={{ backgroundColor: mood.color }}
          >
            {mood.name}
          </button>
        ))}
      </div>

      {/* Spotify Search Bar */}
      <div className="spotify-search-container">
        <div className="search-input-wrapper">
          <input
            type="text"
            className="spotify-search-bar"
            placeholder="🔍 Search any song......"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {isSearching && <div className="search-spinner">⏳</div>}
        </div>
        
        {searchTerm && (
          <button 
            className="clear-search-btn"
            onClick={() => {
              setSearchTerm("");
              setSpotifyResults([]);
              setIsSpotifySearch(false);
              setSearchError(null);
            }}
          >
            clear
          </button>
        )}
      </div>

      {/* Search Status */}
      {searchTerm && (
        <div className="search-status">
          {isSearching && <p>Searching VibeSpace...</p>}
          {searchError && <p className="error-message">{searchError}</p>}
          {!isSearching && !searchError && spotifyResults.length > 0 && (
            <p>Found {spotifyResults.length} songs on  VibeSpace</p>
          )}
        </div>
      )}

      {/* Filters - Hide when using Spotify search */}
      {!isSpotifySearch && (
        <FilterBar
          genre={genre}
          artist={artist}
          onGenreChange={setGenre}
          onArtistChange={setArtist}
          genreOptions={genreOptions}
          artistOptions={artistOptions}
        />
      )}

      {/* Music Player */}
      <MusicPlayer tracks={displayTracks} />

      {displayTracks.length === 0 && !isSearching && (
        <p className="no-results">
          {isSpotifySearch 
            ? "No songs found on VibeSpace for your search." 
            : "No tracks found for selected filters."}
        </p>
      )}
    </div>
  );
};

export default Songs;
