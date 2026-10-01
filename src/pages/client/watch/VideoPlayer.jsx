import React, { useState, useRef, useEffect } from 'react';
import { 
  FaPlay, 
  FaPause, 
  FaVolumeUp, 
  FaVolumeMute, 
  FaExpand, 
  FaCog, 
  FaStepBackward, 
  FaStepForward 
} from 'react-icons/fa';
import { MdPictureInPictureAlt } from "react-icons/md";

export default function Play({ videoSrc = "https://www.w3schools.com/html/mov_bbb.mp4" }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [showControls, setShowControls] = useState(true);
  
  let controlsTimeout = null;

  // Format time (e.g., 01:25)
  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Toggle Play/Pause
  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Handle Time Update (Progress Bar)
  const handleTimeUpdate = () => {
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    setCurrentTime(current);
    setProgress((current / dur) * 100);
  };

  // Handle Video Load
  const handleLoadedMetadata = () => {
    setDuration(videoRef.current.duration);
  };

  // Handle Seeking
  const handleSeek = (e) => {
    const seekTime = (e.target.value / 100) * duration;
    videoRef.current.currentTime = seekTime;
    setProgress(e.target.value);
  };

  // Handle Volume Change
  const handleVolumeChange = (e) => {
    const vol = e.target.value;
    videoRef.current.volume = vol;
    setVolume(vol);
    setIsMuted(vol == 0);
  };

  // Toggle Mute
  const toggleMute = () => {
    const newMutedState = !isMuted;
    videoRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
    if (newMutedState) {
      setVolume(0);
    } else {
      setVolume(1);
      videoRef.current.volume = 1;
    }
  };

  // Toggle Fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error("Lỗi khi mở Fullscreen", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Picture in Picture
  const togglePiP = async () => {
    try {
      if (videoRef.current !== document.pictureInPictureElement) {
        await videoRef.current.requestPictureInPicture();
      } else {
        await document.exitPictureInPicture();
      }
    } catch (error) {
      console.error("Lỗi PiP", error);
    }
  };

  // Auto-hide controls when mouse is inactive
  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimeout);
    controlsTimeout = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000); // Ẩn sau 3 giây không di chuột
  };

  const handleMouseLeave = () => {
    if (isPlaying) {
      setShowControls(false);
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full mx-auto bg-black group overflow-hidden flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoSrc}
        className="w-full max-h-[70vh] object-contain cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      ></video>

      {/* Center Play Button Overlay */}
      {!isPlaying && (
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white pl-1.5 shadow-[0_0_20px_rgba(0,0,0,0.3)]">
            <FaPlay size={32} />
          </div>
        </div>
      )}

      {/* Controls Container */}
      <div 
        className={`absolute bottom-0 left-0 right-0 px-4 py-2 bg-gradient-to-t from-black/90 to-transparent transition-opacity duration-300 ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        
        {/* Progress Bar */}
        <div className="flex items-center mb-2 group/progress cursor-pointer relative">
          <input
            type="range"
            min="0"
            max="100"
            value={progress || 0}
            onChange={handleSeek}
            className="w-full h-1.5 bg-gray-600 rounded-full appearance-none cursor-pointer z-10 opacity-0 absolute"
          />
          {/* Custom Track (Red & Gray) */}
          <div className="w-full h-1 bg-gray-600/60 rounded-full relative pointer-events-none transition-all duration-200 group-hover/progress:h-1.5">
            <div 
              className="absolute top-0 left-0 h-full bg-red-600 rounded-full"
              style={{ width: `${progress}%` }}
            >
              {/* Red dot at end of progress */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity"></div>
            </div>
          </div>
        </div>

        {/* Bottom Controls Bar */}
        <div className="flex items-center justify-between text-white">
          
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <button onClick={togglePlay} className="hover:text-red-500 transition">
              {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>
            
            {/* Volume Control */}
            <div className="flex items-center gap-2 group/volume">
              <button onClick={toggleMute} className="hover:text-red-500 transition">
                {isMuted || volume === 0 ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-0 opacity-0 group-hover/volume:w-20 group-hover/volume:opacity-100 transition-all duration-300 appearance-none h-1 bg-gray-500 rounded outline-none accent-white cursor-pointer"
              />
            </div>

            {/* Time Display */}
            <div className="text-sm font-medium tracking-wide">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-5">
            <button className="hover:text-red-500 transition">
              <FaStepBackward size={16} />
            </button>
            <button className="hover:text-red-500 transition">
              <FaStepForward size={16} />
            </button>
            <button className="hover:text-gray-300 transition hover:rotate-90 duration-300">
              <FaCog size={18} />
            </button>
            <button onClick={togglePiP} className="hover:text-gray-300 transition">
              <MdPictureInPictureAlt size={20} />
            </button>
            <button onClick={toggleFullscreen} className="hover:text-gray-300 transition">
              <FaExpand size={18} />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
