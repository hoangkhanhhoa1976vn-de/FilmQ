import React, { useContext, useMemo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MoviesContext } from '../../../contexts/MovieProvider';
import { EpisodesContext } from '../../../contexts/EpisodeProvider';
import { FaPlay, FaBell, FaClosedCaptioning, FaMicrophone, FaCommentDots } from "react-icons/fa";

export default function Play() {
  const { id } = useParams();
  const movies = useContext(MoviesContext);
  const episodesData = useContext(EpisodesContext);
  const [play,setPlay] = useState({});
  const moviesshow = useMemo(() => {
    return movies.find((p) => p.id == id) || {};
  }, [id, movies]);

  const episodesmovie = useMemo(() => {
    const a = episodesData.filter((p) => p.movieID == id).sort((a,b) => a.episodeNumber - b.episodeNumber);
     setPlay(a[0]);
    return a ;
  }, [id, episodesData]);


  useEffect(() => {
    window.scrollTo({ top : 0, behavior : 'smooth'});
  }, [play]);

  const mockTopMovies = [
    { id: 1, title: "Fullmetal Alchemist Brot...", year: "2024", episodes: "64", image: "https://picsum.photos/200/300?random=11" },
    { id: 2, title: "Mushoku Tensei: Jobless ...", year: "2024", episodes: "23", image: "https://picsum.photos/200/300?random=12" },
    { id: 3, title: "Monta in the Galaxy", year: "2024", episodes: "24", image: "https://picsum.photos/200/300?random=13" },
    { id: 4, title: "Deep Sea", year: "2024", episodes: "1", image: "https://picsum.photos/200/300?random=14" },
    { id: 5, title: "The Legend of Hei", year: "2024", episodes: "1", image: "https://picsum.photos/200/300?random=15" },
  ];

  return (
    <div className="bg-[#070b14] min-h-screen pb-20 font-sans">
      {/* Video Player Section */}
      <div className="w-full bg-black flex justify-center border-b border-gray-800">
         <div className="w-full max-w-[1200px] aspect-video">
             <iframe
      src={play?.episodeUrl}
      width="100%"
      height="500"
      frameBorder="0"
      allow="autoplay; fullscreen"
      allowFullScreen
      title="Video Player"
    />
         </div>
      </div>

      {/* Main Layout Container */}
      <div className="max-w-[1400px] mx-auto px-6 mt-8 flex flex-col lg:flex-row gap-8 lg:gap-10">
        {/* LEFT COLUMN */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Title & Info */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">{moviesshow.name || 'Đang tải...'}</h1>
              <h2 className="text-[#ffb800] text-sm mt-1 font-semibold">{moviesshow.otherName || "Tên khác chưa cập nhật"}</h2>
            </div>
            <div className="text-sm text-gray-400 max-w-xl">
              <p className="line-clamp-3 leading-relaxed">{moviesshow.description}</p>
              <button className="text-[#ffb800] mt-2 font-bold hover:underline">
                Thông tin phim &gt;
              </button>
            </div>
          </div>
          
          {/* Alert Box */}
          <div className="bg-gradient-to-r from-[#3b5998] to-[#1e293b] rounded-xl p-4 text-sm text-white flex items-start gap-3 shadow-lg">
            <FaBell className="text-[#ffb800] mt-1 shrink-0 text-lg" />
            <div className="flex flex-col gap-1">
              <p>Click chọn SV 1, SV 2 hoặc SV 3 nếu không xem được.</p>
              <p>Tham gia <a href="#" className="text-[#ffb800] font-bold hover:underline">nhóm Game Telegram</a></p>
              <p>Mời bạn tham gia <a href="#" className="text-[#ffb800] font-bold hover:underline">nhóm discord của RoPhim</a></p>
            </div>
          </div>

          {/* Servers & Versions */}
          <div className="bg-[#111526] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#1e293b]">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Bản chiếu:</span>
              <button className="bg-[#ffb800] text-black px-4 py-1.5 rounded-md font-bold text-sm flex items-center gap-2 transition-transform hover:scale-105 shadow-md">
                <FaClosedCaptioning size={16} /> Vietsub
              </button>
              <button className="bg-[#1e2332] text-white px-4 py-1.5 rounded-md font-bold text-sm flex items-center gap-2 hover:bg-[#2a3143] transition-colors border border-gray-700">
                <FaMicrophone size={14} /> Thuyết Minh
              </button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Server:</span>
              <button className="bg-[#ffb800] text-black px-4 py-1.5 rounded-md font-bold text-sm shadow-md">SVR 1</button>
              <button className="bg-[#1e2332] text-white px-4 py-1.5 rounded-md font-bold text-sm hover:bg-[#2a3143] border border-gray-700">SVR 2</button>
            </div>
          </div>

          {/* Chọn Phần */}
          <div className="flex items-center gap-3 flex-wrap mt-2">
            <span className="text-xs text-[#ffb800] font-bold uppercase tracking-wider mr-2">Chọn phần:</span>
            <button className="bg-[#ffb800] text-black px-5 py-1.5 rounded-full font-bold text-xs shadow-md">Tập 1 - 83</button>
            <button className="bg-[#111526] text-gray-300 border border-gray-700 hover:bg-[#1e2332] hover:text-white px-5 py-1.5 rounded-full font-bold text-xs transition-colors">Tập 84 - 163</button>
            <button className="bg-[#111526] text-gray-300 border border-gray-700 hover:bg-[#1e2332] hover:text-white px-5 py-1.5 rounded-full font-bold text-xs transition-colors">Tập 164 - 243</button>
          </div>

          {/* Episodes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mt-2">
            {episodesmovie.map((ep, idx) => (
              <button onClick={() => setPlay(ep)}
                key={ep.id}
                className={`py-2.5 rounded-lg font-bold text-sm flex justify-center items-center gap-2 transition-all ${ep.id == play.id ? 'bg-[#ffb800] text-black shadow-[0_0_15px_rgba(255,184,0,0.3)]' : 'bg-[#111526] text-gray-300 hover:bg-[#1e2332] border border-[#1e293b]'}`}
              >
                <FaPlay size={10} /> Tập {ep.episodeNumber}
              </button>
            ))}
          </div>

          {/* Comments Section */}
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <FaCommentDots className="text-white text-xl" />
              <h2 className="text-white font-bold text-xl">Bình luận (0)</h2>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Vui lòng <span className="text-[#ffb800] cursor-pointer hover:underline font-bold">đăng nhập</span> để tham gia bình luận.
            </p>
            <div className="w-full bg-[#111526] rounded-2xl h-[200px] flex flex-col items-center justify-center gap-3 border border-[#1e293b]">
              <FaCommentDots className="text-gray-600 text-4xl" />
              <span className="text-gray-500 text-sm">Chưa có bình luận nào</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN (Recommended) */}
        <div className="w-full lg:w-[350px] shrink-0">
          <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-800 pb-2">Đề xuất cho bạn</h3>
          <div className="flex flex-col gap-6">
            {mockTopMovies.map((movie) => (
              <div key={movie.id} className="flex gap-4 cursor-pointer group">
                <img src={movie.image} alt={movie.title} className="w-20 h-28 object-cover rounded-lg group-hover:scale-105 transition-transform shadow-md" />
                <div className="flex flex-col gap-1.5 justify-center">
                  <span className="text-white font-bold text-sm group-hover:text-[#ffb800] transition-colors line-clamp-2 leading-tight">{movie.title}</span>
                  <span className="text-[#ffb800] text-[10px] px-2 py-0.5 border border-[#ffb800] rounded self-start font-bold uppercase">Plus</span>
                  <span className="text-gray-500 text-xs mt-1">Nhật Bản • 112 phút</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
