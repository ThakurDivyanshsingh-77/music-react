
const clientId = "03514a4720dc4076ad44407f6d7515f6";
const clientSecret = "8596d1a861d945f596e90a5a21f2fd24";

// Get access token
export async function getSpotifyToken() {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + btoa(clientId + ":" + clientSecret)
    },
    body: "grant_type=client_credentials"
  });

  const data = await res.json();
  return data.access_token;
}

// Search songs on Spotify
export async function searchSpotifySongs(query) {
  if (!query.trim()) return [];
  
  const token = await getSpotifyToken();
  
  const res = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=20`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) {
    throw new Error('Failed to search Spotify');
  }

  const data = await res.json();
  
  return data.tracks.items.map(track => ({
    id: track.id,
    title: track.name,
    artist: track.artists.map(a => a.name).join(", "),
    album: track.album.name,
    url: `https://open.spotify.com/embed/track/${track.id}`,
    image: track.album.images[0]?.url || '',
    duration: track.duration_ms,
    preview_url: track.preview_url
  }));
}

// Get songs for a mood
export async function getSongsByMood(mood) {
  const token = await getSpotifyToken();

  const res = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(mood)}&type=track&limit=20`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  const data = await res.json();

  return data.tracks.items.map(track => ({
    title: track.name,
    artist: track.artists.map(a => a.name).join(", "),
    url: `https://open.spotify.com/embed/track/${track.id}`,
    mood
  }));
}
