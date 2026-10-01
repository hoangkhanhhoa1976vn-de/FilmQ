import { useState, useEffect, useContext, useMemo } from "react";
import {
  FaCrown,
  FaHeart,
  FaPlus,
  FaShare,
  FaStar,
  FaLock,
  FaCommentDots,
  FaPlay,
  FaBell,
  FaClosedCaptioning,
  FaMicrophone
} from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { MoviesContext } from "../../../contexts/MovieProvider";
import { EpisodesContext } from "../../../contexts/EpisodeProvider";
import Play from "../watch/Play";

const mockTopMovies = [
  {
    id: 1,
    title: "Fullmetal Alchemist Brot...",
    year: "2024",
    episodes: "64",
    image: "https://picsum.photos/200/300?random=11",
  },
  {
    id: 2,
    title: "Mushoku Tensei: Jobless ...",
    year: "2024",
    episodes: "23",
    image: "https://picsum.photos/200/300?random=12",
  },
  {
    id: 3,
    title: "Monta in the Galaxy",
    year: "2024",
    episodes: "24",
    image: "https://picsum.photos/200/300?random=13",
  },
  {
    id: 4,
    title: "Deep Sea",
    year: "2024",
    episodes: "1",
    image: "https://picsum.photos/200/300?random=14",
  },
  {
    id: 5,
    title: "The Legend of Hei",
    year: "2024",
    episodes: "1",
    image: "https://picsum.photos/200/300?random=15",
  },
  {
    id: 6,
    title: "Tate no Yuusha no Nariag...",
    year: "2024",
    episodes: "25",
    image: "https://picsum.photos/200/300?random=16",
  },
  {
    id: 7,
    title: "Tensei shitara Slime Datta...",
    year: "2024",
    episodes: "24",
    image: "https://picsum.photos/200/300?random=17",
  },
  {
    id: 8,
    title: "Seoul Station",
    year: "2024",
    episodes: "1",
    image: "https://picsum.photos/200/300?random=18",
  },
  {
    id: 9,
    title: "Nezha: Birth of the Demo...",
    year: "2024",
    episodes: "1",
    image: "https://picsum.photos/200/300?random=19",
  },
  {
    id: 10,
    title: "Spirited Away",
    year: "2024",
    episodes: "1",
    image: "https://picsum.photos/200/300?random=20",
  },
];

function Detail() {
  const [activeTab, setActiveTab] = useState("Tập phim");
  const [activePart, setActivePart] = useState("Tập 1 - 30");

  const { id } = useParams();
  const movies = useContext(MoviesContext);
  const episodesData = useContext(EpisodesContext);

  const moviesshow = useMemo(() => {
    return movies.find((p) => p.id == id);
  }, [id, movies]);

  const episodesmovie = useMemo(() => {
    return episodesData.filter((p) => p.movieID == id).sort((a,b) => a.episodeNumber - b.episodeNumber)
  }, [id, episodesData]);

  console.log(episodesmovie);
  const [isWatching, setIsWatching] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {moviesshow && (
        <div className="bg-[#070b14] min-h-screen pb-20 font-sans">
          
          {isWatching ? (
            <div className="w-full bg-black flex justify-center border-b border-gray-800">
               <div className="w-full max-w-[1200px] aspect-video">
                  <Play videoSrc={episodesmovie?.[0]?.episodeUrl || "https://www.w3schools.com/html/mov_bbb.mp4"} />
               </div>
            </div>
          ) : (
            <div className="relative w-full h-[350px] md:h-[500px]">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${moviesshow.imgUrl})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/60 to-transparent" />
            </div>
          )}

          {/* Main Layout Container */}
          
          {/* Main Layout Container */}
          {isWatching ? (
            <div className="max-w-[1400px] mx-auto px-6 mt-8 flex flex-col lg:flex-row gap-8 lg:gap-10">
              {/* LEFT COLUMN */}
              <div className="flex-1 flex flex-col gap-6">
                
                {/* Title & Info */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-white">{moviesshow.name}</h1>
                    <h2 className="text-[#ffb800] text-sm mt-1 font-semibold">{moviesshow.otherName || "Ten Thousand Worlds"}</h2>
                  </div>
                  <div className="text-sm text-gray-400 max-w-xl">
                    <p className="line-clamp-3 leading-relaxed">{moviesshow.description}</p>
                    <button 
                      onClick={() => setIsWatching(false)}
                      className="text-[#ffb800] mt-2 font-bold hover:underline"
                    >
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
                    <button
                      key={ep.id}
                      className={`py-2.5 rounded-lg font-bold text-sm flex justify-center items-center gap-2 transition-all ${idx === 0 ? 'bg-[#ffb800] text-black shadow-[0_0_15px_rgba(255,184,0,0.3)]' : 'bg-[#111526] text-gray-300 hover:bg-[#1e2332] border border-[#1e293b]'}`}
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
                  {mockTopMovies.slice(0, 5).map((movie) => (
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
          ) : (
            <div className="max-w-[1400px] mx-auto px-6 relative z-10 -mt-[100px] lg:-mt-[220px] flex flex-col lg:flex-row gap-8 lg:gap-10">

            {/* LEFT SIDEBAR */}
            <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-8">
              {/* Poster */}
              <div className="rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)] border border-[#1e293b]">
                <img
                  src={moviesshow.imgUrl}
                  alt="Thần Tượng Luyện Kim"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Movie Metadata */}
              <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-extrabold text-white leading-tight ">
                  Spider-man
                </h1>
                <h2 className="text-[#ffb800] text-sm font-semibold">
                  Fullmetal Alchemist Brotherhood
                </h2>

                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="border border-[#ffb800] text-[#ffb800] text-[11px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    Plus
                  </span>
                  <span className="bg-gray-200 text-black text-[11px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                    Vietsub
                  </span>
                  <span className="border border-gray-600 text-gray-300 text-[11px] px-2 py-0.5 rounded font-medium">
                    2024
                  </span>
                  <span className="border border-gray-600 text-gray-300 text-[11px] px-2 py-0.5 rounded font-medium">
                    64 Tập
                  </span>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <h3 className="text-white font-bold text-sm mb-2">
                    Giới thiệu:
                  </h3>
                  <p className="text-gray-400 text-[13px] leading-relaxed">
                    Spider-Man (Người Nhện) là siêu anh hùng nổi tiếng do Stan
                    Lee và Steve Ditko đồng sáng tạo từ năm 1962. Tên thật của
                    anh là Peter Parker, một học sinh bị nhện phóng xạ cắn và có
                    sức mạnh phi thường.
                  </p>
                </div>

                {/* Details List */}
                <div className="flex flex-col gap-1.5 mt-2">
                  <p className="text-[13px]">
                    <span className="text-white font-bold">Thời lượng:</span>{" "}
                    <span className="text-gray-400">24 phút</span>
                  </p>
                  <p className="text-[13px]">
                    <span className="text-white font-bold">Lượt xem:</span>{" "}
                    <span className="text-gray-400">133</span>
                  </p>
                  <p className="text-[13px]">
                    <span className="text-white font-bold">Quốc gia:</span>{" "}
                    <span className="text-gray-400">Japan</span>
                  </p>
                  <p className="text-[13px]">
                    <span className="text-white font-bold">Đạo diễn:</span>{" "}
                    <span className="text-gray-400">Yasuhiro Irie</span>
                  </p>
                </div>
              </div>

              {/* Characters */}
              <div className="mt-2">
                <h3 className="text-white font-bold text-lg mb-4">Nhân vật</h3>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src="https://picsum.photos/100/100?random=2"
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-700"
                      alt="Edward Elric"
                    />
                    <span className="text-gray-400 text-[11px]">
                      Edward Elric
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src="https://picsum.photos/100/100?random=3"
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-700"
                      alt="Alphonse"
                    />
                    <span className="text-gray-400 text-[11px]">
                      Alphonse ...
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src="https://picsum.photos/100/100?random=4"
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-700"
                      alt="Roy Mustang"
                    />
                    <span className="text-gray-400 text-[11px]">
                      Roy Musta...
                    </span>
                  </div>
                </div>
              </div>

              {/* Top Phim Tuần Này */}
              <div className="mt-4">
                <h3 className="text-white font-bold text-lg mb-6">
                  Top phim tuần này
                </h3>
                <div className="flex flex-col gap-5">
                  {mockTopMovies.map((movie, index) => (
                    <div
                      key={movie.id}
                      className="flex items-center gap-4 cursor-pointer group"
                    >
                      <span
                        className={`text-3xl font-black italic min-w-[30px] text-center ${index < 3 ? "text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.6)]" : "text-pink-600"}`}
                      >
                        {index + 1}
                      </span>
                      <img
                        src={movie.image}
                        alt={movie.title}
                        className="w-12 h-16 object-cover rounded-md group-hover:scale-105 transition-transform"
                      />
                      <div className="flex flex-col">
                        <span className="text-white text-sm font-semibold group-hover:text-yellow-400 transition-colors line-clamp-1">
                          {movie.title}
                        </span>
                        <span className="text-gray-500 text-[11px] mt-1">
                          {movie.year} • {movie.episodes} Tập
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex-1 flex flex-col gap-8">
              {/* Action Box */}
              <div className="bg-[#111526] rounded-2xl p-6 lg:p-8 flex flex-col gap-8 shadow-xl">
                {/* Top Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-6">
                    <Link to={`/play/${moviesshow.id}`}>
                    <button 
                      className="bg-[#ffb800] hover:bg-[#e6a600] text-black font-bold py-3 px-8 rounded-full flex items-center gap-2 transition-colors text-[15px]"
                 
                    >
                      <FaPlay size={14} /> Xem Ngay
                    </button></Link>
                    <div className="flex items-center gap-6">
                      <button className="flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                        <FaHeart size={18} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">
                          Yêu thích
                        </span>
                      </button>
                      <button className="flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                        <FaPlus size={18} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">
                          Thêm vào
                        </span>
                      </button>
                      <button className="flex flex-col items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
                        <FaShare size={18} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">
                          Chia sẻ
                        </span>
                      </button>
                    </div>
                  </div>
                  <button className="bg-[#1e293b] hover:bg-[#334155] text-blue-400 font-bold py-2.5 px-5 rounded-full flex items-center gap-2 transition-colors text-sm border border-[#334155]">
                    <FaStar size={14} /> 0 Đánh giá
                  </button>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-8 border-b border-[#1e293b]">
                  {["Tập phim", "Gallery", "Diễn viên", "Đề xuất"].map(
                    (tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 text-sm font-bold transition-colors border-b-2 ${activeTab === tab ? "text-yellow-400 border-yellow-400" : "text-gray-400 border-transparent hover:text-white"}`}
                      >
                        {tab}
                      </button>
                    ),
                  )}
                </div>

                {/* Tab Content - Tập phim */}
                {activeTab === "Tập phim" && (
                  <div className="flex flex-col gap-6 mt-2">
                    {/* Part Selectors */}
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400 text-xs font-bold uppercase mr-2">
                        Chọn phần:
                      </span>
                      {["Tập 1 - 30", "Tập 31 - 60", "Tập 61 - 64"].map(
                        (part) => (
                          <button
                            key={part}
                            onClick={() => setActivePart(part)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${activePart === part ? "bg-[#ffb800] text-black" : "bg-[#1e2332] text-gray-300 hover:bg-[#2a3143]"}`}
                          >
                            {part}
                          </button>
                        ),
                      )}
                    </div>

                    {/* Episodes Grid */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                      {episodesmovie.map((ep) => (
                        <button
                          key={ep.id}
                          onClick={() => {
                            setIsWatching(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="bg-[#1e2332] hover:bg-[#2a3143] border border-[#2a3143] hover:border-gray-500 rounded-lg py-2 flex items-center justify-center gap-2 transition-colors relative group"
                        >
                          <FaLock className="text-red-500" size={12} />
                          <span className="text-white text-sm font-semibold">
                            Tập {ep.episodeNumber}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Các bản chiếu */}
              <div className="mt-2">
                <h2 className="text-white font-bold text-xl mb-4">
                  Các bản chiếu
                </h2>
                <div className="flex items-center gap-4">
                  {/* Version Card */}
                  <div className="relative w-[280px] h-[160px] rounded-2xl overflow-hidden group border border-[#1e293b]">
                    {/* Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: "url(/banner.jpg)" }}
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />

                    {/* Content */}
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center">
                          <FaCommentDots className="text-white text-xs" />
                        </div>
                        <span className="text-white font-bold text-sm">
                          Vietsub #1
                        </span>
                      </div>
                      <span className="text-white font-black text-3xl">1</span>
                      <button className="bg-white text-black font-bold text-xs py-2 px-4 rounded self-start hover:bg-gray-200 transition-colors">
                        Xem bản này
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bình luận */}
              <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <FaCommentDots className="text-white text-xl" />
                  <h2 className="text-white font-bold text-xl">
                    Bình luận (0)
                  </h2>
                </div>
                <p className="text-gray-400 text-sm mb-6">
                  Vui lòng{" "}
                  <span className="text-yellow-400 cursor-pointer hover:underline font-bold">
                    đăng nhập
                  </span>{" "}
                  để tham gia bình luận.
                </p>

                <div className="w-full bg-[#111526] rounded-2xl h-[200px] flex flex-col items-center justify-center gap-3 border border-[#1e293b]">
                  <FaCommentDots className="text-gray-600 text-4xl" />
                  <span className="text-gray-500 text-sm">
                    Chưa có bình luận nào
                  </span>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      )}
    </>
  );
}

export default Detail;
