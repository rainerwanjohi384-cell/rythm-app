import React, { useRef, useEffect, useState } from "react";

function MusicPlayer({
  currentSong,
  isPlaying,
  togglePlay,
  nextSong,
  prevSong,
  volume,
  setVolume,
  songs
}) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
      if (isPlaying) {
        audio.play().catch(error => console.error('Error playing audio:', error));
      } else {
        audio.pause();
      }
    }
  }, [isPlaying, currentSong, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateProgress = () => {
        setCurrentTime(audio.currentTime);
        setProgress((audio.currentTime / audio.duration) * 100);
      };
      const updateDuration = () => {
        setDuration(audio.duration);
      };
      const handleEnded = () => {
        nextSong();
      };

      audio.addEventListener('timeupdate', updateProgress);
      audio.addEventListener('loadedmetadata', updateDuration);
      audio.addEventListener('ended', handleEnded);

      return () => {
        audio.removeEventListener('timeupdate', updateProgress);
        audio.removeEventListener('loadedmetadata', updateDuration);
        audio.removeEventListener('ended', handleEnded);
      };
    }
  }, [currentSong, nextSong]);

  const handleSeek = (e) => {
    const rect = e.target.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const audio = audioRef.current;
    if (audio && audio.duration) {
      const newTime = percentage * audio.duration;
      audio.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress(percentage * 100);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="music-player">
      <audio ref={audioRef} src={currentSong?.audio} preload="metadata" />

      {/* Left Section - Song Info */}
      <div className="player-left">
        <div className="song-info">
          <img
            src={currentSong?.img}
            alt={currentSong?.title}
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/56x56/1ed760/ffffff?text=${currentSong?.title.charAt(0)}`;
            }}
          />
          <div className="song-details">
            <h4>{currentSong?.title}</h4>
            <p>{currentSong?.artist}</p>
          </div>
        </div>
      </div>

      {/* Center Section - Controls & Progress */}
      <div className="player-center">
        <div className="controls">
          <button onClick={prevSong}>⏮</button>
          <button onClick={togglePlay} style={{ fontSize: '24px', backgroundColor: '#1ed760', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isPlaying ? '⏸' : '▶️'}
          </button>
          <button onClick={nextSong}>⏭</button>
        </div>

        <div className="progress-container">
          <span className="time-display">{formatTime(currentTime)}</span>
          <div className="progress-bar" onClick={handleSeek}>
            <div
              className="progress-filled"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="time-display">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right Section - Volume */}
      <div className="player-right">
        <div className="volume-container">
          <span style={{ fontSize: '16px', color: '#b3b3b3' }}>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;
