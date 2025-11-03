import React, { useState } from "react";
import Header from "./components/Header";
import SongList from "./components/SongList";
import AlbumCarousel from "./components/AlbumCarousel";
import MusicPlayer from "./components/MusicPlayer";

// Example songs with real artists
const songs = [
  {
    id: 1,
    title: "Sprinter",
    artist: "Central Cee & Dave",
    audio: "/songs/Central Cee & Dave - Sprinter (Lyrics).mp3",
    img: "/images/SPRINTER Streetwear.jpg",
    duration: "3:49"
  },
  {
    id: 2,
    title: "Mood",
    artist: "24kGoldn ft. iann dior",
    audio: "/songs/24kGoldn - Mood (Official Video) ft. iann dior.mp3",
    img: "/images/24kGoldn - Mood (Official Video) ft_ iann dior.jpg",
    duration: "2:20"
  },
  {
    id: 3,
    title: "Hey Brother",
    artist: "Avicii",
    audio: "/songs/Avicii - Hey Brother.mp3",
    img: "/images/Avicii - Hey Brother.jpg",
    duration: "4:14"
  },
  {
    id: 4,
    title: "The Nights",
    artist: "Avicii",
    audio: "/songs/Avicii - The Nights (Lyrics) ＂my father told me＂.mp3",
    img: "/images/Avicii - The Nights (Lyrics) _my father told me_.jpg",
    duration: "2:56"
  },
  {
    id: 5,
    title: "Wake Me Up",
    artist: "Avicii",
    audio: "/songs/Avicii - Wake Me Up (Official Video).mp3",
    img: "/images/Avicii - Wake Me Up.jpg",
    duration: "4:07"
  },
  {
    id: 6,
    title: "BOP",
    artist: "DaBaby",
    audio: "/songs/DaBaby - BOP (Lyrics).mp3",
    img: "/images/DaBaby - BOP (Lyrics).jpg",
    duration: "2:40"
  },
  {
    id: 7,
    title: "TOES",
    artist: "DaBaby Ft. Lil Baby & Moneybagg Yo",
    audio: "/songs/DaBaby Ft. Lil Baby & Moneybagg Yo - TOES [Official Audio].mp3",
    img: "/images/KIRK.jpg",
    duration: "3:20"
  },
  {
    id: 8,
    title: "Young Dumb & Broke",
    artist: "Khalid",
    audio: "/songs/Khalid - Young Dumb & Broke (Official Video).mp3",
    img: "/images/young, dumb and broke.jpg",
    duration: "3:22"
  },
  {
    id: 9,
    title: "Alone",
    artist: "Marshmello",
    audio: "/songs/Marshmello - Alone (Official Music Video).mp3",
    img: "/images/download (1).jpg",
    duration: "3:20"
  },
  {
    id: 10,
    title: "HOPE",
    artist: "NF",
    audio: "/songs/NF - HOPE (Lyrics).mp3",
    img: "/images/Diseño de poster del álbum HOPE - NF.jpg",
    duration: "4:20"
  },
  {
    id: 11,
    title: "Shotta Flow Remix",
    artist: "NLE Choppa ft. Blueface",
    audio: "/songs/NLE Choppa - Shotta Flow Remix ft. Blueface (Official Music Video).mp3",
    img: "/images/Shotta Flow (feat_ Blueface) - Remix.jpg",
    duration: "2:53"
  },
  {
    id: 12,
    title: "Congratulations",
    artist: "Post Malone",
    audio: "/songs/Post Malone - congratulations.mp3",
    img: "/images/Post Malone - Congratulations.jpg",
    duration: "3:40"
  },
  {
    id: 13,
    title: "Down Below",
    artist: "Roddy Ricch",
    audio: "/songs/Roddy Ricch - Down Below.mp3",
    img: "/images/download (1).jpg",
    duration: "2:30"
  },
  {
    id: 14,
    title: "The Business",
    artist: "Tiësto",
    audio: "/songs/Tiësto - The Business (Official Music Video).mp3",
    img: "/images/Tiësto - The Business.jpg",
    duration: "2:44"
  }
];

function App() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentSong = songs[currentSongIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
    setIsPlaying(true);
  };

  const selectSong = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <SongList
          songs={songs}
          currentSongIndex={currentSongIndex}
          setCurrentSongIndex={selectSong}
          setIsPlaying={setIsPlaying}
        />
      </div>

      {/* Main Content */}
      <div className="main-content">
        <Header />

        <div className="content">
          <AlbumCarousel
            songs={songs}
            currentSong={currentSong}
            setCurrentSong={(song) => {
              const index = songs.findIndex(s => s.id === song.id);
              selectSong(index);
            }}
          />
        </div>
      </div>

      {/* Fixed Bottom Music Player */}
      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        nextSong={nextSong}
        prevSong={prevSong}
        volume={volume}
        setVolume={setVolume}
        songs={songs}
      />
    </div>
  );
}

export default App;
