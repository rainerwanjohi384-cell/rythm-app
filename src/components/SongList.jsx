import React from "react";

function SongList({ songs, currentSongIndex, setCurrentSongIndex, setIsPlaying }) {
  return (
    <div className="sidebar">
      {/* Logo/Brand */}
      <div style={{ padding: '24px', borderBottom: '1px solid #333' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Rythm</h2>
      </div>

      {/* Playlist */}
      <div className="playlist">
        <h3>Songs</h3>
        <div className="song-list-scroll">
          {songs.map((song, index) => (
            <div
              key={song.id}
              className={`song-item ${currentSongIndex === index ? 'active' : ''}`}
              onClick={() => {
                setCurrentSongIndex(index);
                setIsPlaying(true);
              }}
            >
              <img
                src={song.img}
                alt={song.title}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/40x40/1ed760/ffffff?text=${song.title.charAt(0)}`;
                }}
              />
              <div className="song-details">
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>
              <span className="duration">{song.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SongList;