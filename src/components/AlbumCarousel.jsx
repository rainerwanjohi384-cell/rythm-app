import React from "react";

export default function AlbumCarousel({ songs, currentSong, setCurrentSong }) {
  return (
    <div>
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', color: '#fff' }}>
          Made for You
        </h2>
        <div className="album-grid">
          {songs.map((song) => (
            <div
              key={song.id}
              className="album-card"
              onClick={() => setCurrentSong(song)}
            >
              <img
                src={song.img}
                alt={song.title}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/180x180/1ed760/ffffff?text=${song.title.charAt(0)}`;
                }}
              />
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
