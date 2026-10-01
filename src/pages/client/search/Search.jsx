import { useState, useMemo, useContext, useEffect } from "react";
import { Link, useSearchParams, useNavigate, useLocation, useParams } from "react-router-dom";
import { FiSearch, FiCalendar, FiEye, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { FaShieldAlt } from "react-icons/fa";
import { BsChatDotsFill, BsSendFill } from "react-icons/bs";
import { MoviesContext } from "../../../contexts/MovieProvider";
import { PlansContext } from "../../../contexts/PlanProvider";
import { CategoriesContext } from "../../../contexts/CategoryProvider";
import { CountriesContext } from "../../../contexts/CountryProvider";
import { MOCK_MOVIES, mergeMoviesWithFirebase } from "./searchData";
import { log } from "firebase/firestore/pipelines";

function Search() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id: paramId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get("q") || "";

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [currentPage, setCurrentPage] = useState(1);
  const [jumpPageInput, setJumpPageInput] = useState("1");
  const [activeMovieId, setActiveMovieId] = useState(null);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: "ai", text: "Xin chào! Mình là trợ lý AI của FilmQ. Bạn đang muốn tìm kiếm hoặc cần gợi ý phim gì hôm nay?" }
  ]);
  const [inputChat, setInputChat] = useState("");

  const firebaseMovies = useContext(MoviesContext) || [];
  const plans = useContext(PlansContext) || [];
  const categories = useContext(CategoriesContext) || [];
  const countries = useContext(CountriesContext) || [];

  // Đồng bộ search param URL khi thay đổi
  useEffect(() => {
    setSearchTerm(queryParam);
  }, [queryParam]);


  // Xác định tiêu đề hiển thị động theo Route
  const { titlePrefix, titleSuffix } = useMemo(() => {
    if (location.pathname.startsWith("/phim-bo")) {
      return { titlePrefix: "Phim ", titleSuffix: "bộ" };
    }
    if (location.pathname.startsWith("/the-loai") && paramId) {
      const cat = categories.find((c) => c.id === paramId || c.name === paramId);
      return { titlePrefix: "Thể loại: ", titleSuffix: cat ? cat.name : "Tất cả" };
    }
    if (location.pathname.startsWith("/quoc-gia") && paramId) {
      const ctry = countries.find((c) => c.id === paramId || c.name === paramId);
      return { titlePrefix: "Quốc gia: ", titleSuffix: ctry ? ctry.name : "Tất cả" };
    }
    if (location.pathname.startsWith("/search")) {
      return { titlePrefix: "Tìm ", titleSuffix: "kiếm" };
    }
    return { titlePrefix: "Phim ", titleSuffix: "lẻ" };
  }, [location.pathname, paramId, categories, countries]);

  // Lọc theo route (thể loại / quốc gia) và theo từ khóa tìm kiếm
  const filteredMovies = useMemo(() => {
    let list = firebaseMovies;
console.log(list);

    // Lọc theo thể loại nếu có param
    if (location.pathname.startsWith("/the-loai") && paramId) {
      list = list.filter((m) =>
        m.listcate?.includes(paramId) ||
        m.category?.toLowerCase().includes(paramId.toLowerCase())
      );
    }

    // Lọc theo quốc gia nếu có param
    if (location.pathname.startsWith("/quoc-gia") && paramId) {
      list = list.filter((m) =>
        m.countryID === paramId ||
        m.country?.toLowerCase().includes(paramId.toLowerCase())
      );
    }

    // Lọc theo từ khóa tìm kiếm
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(
        (m) =>
          m.name?.toLowerCase().includes(q) ||
          m.subtitle?.toLowerCase().includes(q) ||
          m.country?.toLowerCase().includes(q) ||
          m.category?.toLowerCase().includes(q) ||
          m.year?.includes(q)
      );
    }
console.log(list);

    return list;
  }, [firebaseMovies, searchTerm, location.pathname, paramId]);

  // Phân trang: Mỗi trang 14 phim (2 hàng x 7 cột như trong hình)
  const itemsPerPage = 14;
  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / itemsPerPage));

  const currentMovies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredMovies.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredMovies, currentPage, itemsPerPage]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setSearchParams(searchTerm.trim() ? { q: searchTerm.trim() } : {});
    setCurrentPage(1);
    setJumpPageInput("1");
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setJumpPageInput(String(page));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleJumpPage = (e) => {
    e.preventDefault();
    const pageNum = parseInt(jumpPageInput, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      handlePageChange(pageNum);
    }
  };

  const handleSendChat = (e) => {
    if (e) e.preventDefault();
    if (!inputChat.trim()) return;
    const userText = inputChat.trim();
    setChatMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInputChat("");

    // Trợ lý AI gợi ý phim thông minh
    setTimeout(() => {
      let reply = "Dạ, gợi ý tuyệt vời cho bạn: ";
      const found = allMovies.find(
        (m) =>
          m.name.toLowerCase().includes(userText.toLowerCase()) ||
          m.category.toLowerCase().includes(userText.toLowerCase()) ||
          m.country.toLowerCase().includes(userText.toLowerCase())
      );
      if (found) {
        reply += `Phim "${found.name}" (${found.subtitle}) cực kỳ hấp dẫn thuộc thể loại ${found.category} (${found.country})!`;
      } else {
        reply += `Bạn có thể xem thử phim "Trăn Khổng Lồ 4", "Thâm Hải", "Lời Thì Thầm" hoặc "Doraemon" đang rất hot hôm nay!`;
      }
      setChatMessages((prev) => [...prev, { sender: "ai", text: reply }]);
    }, 500);
  };

  // Helper trả về màu sắc badge gói xem phim
  const getPlanBadgeClass = (plan) => {
    switch (plan?.toUpperCase()) {
      case "PLUS":
        return "bg-[#f59e0b] text-black";
      case "BASIC":
        return "bg-[#0284c7] text-white";
      case "PREMIUM":
        return "bg-[#e11d48] text-white";
      case "FREE":
      default:
        return "bg-[#334155] text-white";
    }
  };

  // Helper trả về màu sắc badge quốc gia
  const getCountryBadgeClass = (country, defaultClass) => {
    if (defaultClass) return defaultClass;
    switch (country?.toUpperCase()) {
      case "HÀN QUỐC":
        return "bg-[#0ea5e9]";
      case "HỒNG KÔNG":
        return "bg-[#8b5cf6]";
      case "ÂU MỸ":
        return "bg-[#2563eb]";
      case "TRUNG QUỐC":
        return "bg-[#dc2626]";
      case "VIỆT NAM":
        return "bg-[#ea580c]";
      case "THÁI LAN":
        return "bg-[#059669]";
      case "NHẬT BẢN":
        return "bg-[#e11d48]";
      case "BRAZIL":
      case "INDONESIA":
        return "bg-[#7c3aed]";
      case "ẤN ĐỘ":
        return "bg-[#4f46e5]";
      case "THỔ NHĨ KỲ":
      case "IRELAND":
        return "bg-[#6366f1]";
      case "MEXICO":
        return "bg-[#9333ea]";
      default:
        return "bg-[#2563eb]";
    }
  };

  // Tạo danh sách các số trang cần hiển thị
  const renderPaginationButtons = () => {
    const pages = [];
    const maxVisible = 5;

    for (let i = 1; i <= Math.min(maxVisible, totalPages); i++) {
      pages.push(i);
    }

    if (totalPages > maxVisible) {
      if (totalPages > maxVisible + 1) {
        pages.push("...");
      }
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="relative w-full min-h-screen bg-[#070b14] text-white pt-24 pb-16 px-4 md:px-8 lg:px-12 select-none overflow-x-hidden">
      {/* Hiệu ứng hạt đốm sáng vũ trụ nền (Cosmic Glowing Ambient Particles) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-[8%] left-[12%] w-2 h-2 rounded-full bg-cyan-400 blur-[1px] opacity-75 animate-pulse" />
        <div className="absolute top-[15%] right-[25%] w-1.5 h-1.5 rounded-full bg-amber-400 blur-[1px] opacity-60 animate-ping" />
        <div className="absolute top-[28%] left-[30%] w-2.5 h-2.5 rounded-full bg-fuchsia-500 blur-[2px] opacity-50" />
        <div className="absolute top-[40%] right-[10%] w-2 h-2 rounded-full bg-blue-400 blur-[1px] opacity-70 animate-pulse" />
        <div className="absolute top-[65%] left-[8%] w-1.5 h-1.5 rounded-full bg-cyan-300 blur-[1px] opacity-65" />
        <div className="absolute top-[75%] right-[32%] w-2.5 h-2.5 rounded-full bg-yellow-400 blur-[2px] opacity-60" />
        <div className="absolute top-[88%] left-[45%] w-2 h-2 rounded-full bg-pink-500 blur-[1px] opacity-50 animate-pulse" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-0 max-w-[1600px] mx-auto">
        {/* HEADER TOP BAR: TIÊU ĐỀ & THANH TÌM KIẾM NEON CYAN */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-3 border-b border-gray-800/40">
          {/* Tiêu đề góc trái */}
          <div className="flex items-center gap-2">
            <h1 className="text-3xl md:text-4xl font-black tracking-wide text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">
              {titlePrefix}
              <span className="text-[#00f2fe] drop-shadow-[0_0_15px_rgba(0,242,254,0.7)]">
                {titleSuffix}
              </span>
            </h1>
            {searchTerm && (
              <span className="text-sm font-medium text-gray-400 ml-3 self-end pb-1">
                (Kết quả cho: <strong className="text-cyan-400">"{searchTerm}"</strong> - {filteredMovies.length} phim)
              </span>
            )}
          </div>

          {/* Thanh tìm kiếm góc phải bo tròn hình viên thuốc với viền neon phát sáng */}
          <form
            onSubmit={handleSearchSubmit}
            className="w-full sm:w-[380px] md:w-[440px] relative flex items-center"
          >
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm phim lẻ..."
              className="w-full bg-[#080d1a]/95 text-white placeholder-gray-400 text-sm py-2.5 pl-5 pr-12 rounded-full border border-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.35)] focus:shadow-[0_0_22px_rgba(0,242,254,0.6)] focus:outline-none transition-all duration-300"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSearchParams({});
                }}
                className="absolute right-10 text-gray-400 hover:text-white p-1"
              >
                <FiX size={16} />
              </button>
            )}
            <button
              type="submit"
              className="absolute right-3.5 text-[#00f2fe] hover:text-cyan-300 transition-colors p-1"
              title="Tìm kiếm"
            >
              <FiSearch size={20} />
            </button>
          </form>
        </div>

        {/* LƯỚI DANH SÁCH PHIM (7 CỘT TRÊN MÀN HÌNH LỚN) */}
        {currentMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-x-4 gap-y-7">
            {currentMovies.map((movie, idx) => {
              // Phim đang được chọn hoặc có cờ isFeatured
              const isActive = activeMovieId ? activeMovieId === movie.id : movie.isFeatured;

              return (
                <div
                  key={movie.id || idx}
                  onClick={() => setActiveMovieId(movie.id)}
                  className="group flex flex-col cursor-pointer transition-transform duration-200"
                >
                  <Link to={`/detail/${movie.id}`} className="block">
                    {/* KHUNG POSTER HÌNH ẢNH DỌC */}
                    <div
                      className={`relative w-full aspect-[2/3] rounded-xl overflow-hidden transition-all duration-300 ${isActive
                        ? "border-2 border-[#ffcc00] shadow-[0_0_18px_rgba(255,204,0,0.55)] scale-[1.02]"
                        : "border-2 border-transparent group-hover:border-[#ffcc00] group-hover:shadow-[0_0_18px_rgba(255,204,0,0.55)] group-hover:scale-[1.02]"
                        }`}
                    >
                      <img
                        src={movie.imgUrl}
                        alt={movie.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=80";
                        }}
                      />

                      {/* BADGE GÓI (PLUS / BASIC / PREMIUM / FREE) GÓC TRÊN BÊN PHẢI */}
                      <div
                        className={`absolute top-2 right-2 px-2 py-0.5 rounded-[4px] text-[10px] font-black uppercase tracking-wider shadow-md ${getPlanBadgeClass(
                          movie.plan
                        )}`}
                      >
                        {movie.plan || "FREE"}
                      </div>

                      {/* HÀNG BADGE GÓC DƯỚI TRÊN POSTER: QUỐC GIA & ĐỘ TUỔI/THỜI LƯỢNG */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1 pointer-events-none">
                        {/* Tag Quốc Gia */}
                        <div
                          className={`px-2 py-0.5 rounded-[4px] text-[9.5px] font-black text-white uppercase tracking-wider shadow-md ${getCountryBadgeClass(
                            movie.country,
                            movie.countryColor
                          )}`}
                        >
                          {movie.country}
                        </div>

                        {/* Tag Khiên Đánh Giá / Thời Lượng (Vàng Kim) */}
                        <div className="px-1.5 py-0.5 rounded-[4px] bg-[#eab308] text-black text-[9.5px] font-black flex items-center gap-1 shadow-md">
                          <FaShieldAlt className="text-black text-[9px]" />
                          <span>{movie.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* THÔNG TIN CHI TIẾT BÊN DƯỚI POSTER */}
                    <div className="flex flex-col items-center text-center mt-2.5 px-1">
                      {/* Tên phim Tiếng Việt */}
                      <h3
                        className={`font-bold text-[14px] line-clamp-1 w-full transition-colors duration-200 ${isActive
                          ? "text-[#ffcc00]"
                          : "text-white group-hover:text-[#ffcc00]"
                          }`}
                        title={movie.name}
                      >
                        {movie.name}
                      </h3>

                      {/* Tên gốc / Phụ đề tiếng Anh */}
                      <p
                        className="text-gray-400 text-[11px] line-clamp-1 w-full mt-0.5 font-normal"
                        title={movie.subtitle}
                      >
                        {movie.subtitle}
                      </p>

                      {/* Hàng 2 Pill: Năm & Lượt xem */}
                      <div className="flex items-center justify-center gap-2 mt-2 w-full">
                        {/* Pill Năm (Xanh dương) */}
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#0284c7] text-white text-[10.5px] font-bold shadow-sm">
                          <FiCalendar size={11} />
                          <span>{movie.year}</span>
                        </div>

                        {/* Pill Lượt xem (Cam) */}
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#f97316] text-white text-[10.5px] font-bold shadow-sm">
                          <FiEye size={11} />
                          <span>{movie.views}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="w-full py-24 flex flex-col items-center justify-center text-center">
            <FiSearch size={48} className="text-gray-600 mb-4" />
            <h2 className="text-xl font-bold text-gray-300">Không tìm thấy phim phù hợp</h2>
            <p className="text-gray-500 text-sm mt-1">
              Thử tìm kiếm với từ khóa khác như "Hồng Kông", "2024", "Tế Công"...
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSearchParams({});
              }}
              className="mt-5 px-5 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold transition-colors"
            >
              Xem tất cả phim
            </button>
          </div>
        )}

        {/* THANH PHÂN TRANG (PAGINATION BAR) */}
        {filteredMovies.length > 0 && (
          <div className="mt-14 pt-6 flex flex-wrap items-center justify-center gap-3 text-sm border-t border-gray-800/50">
            {/* Nút Prev < */}
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${currentPage <= 1
                ? "bg-[#141b2d]/50 text-gray-600 cursor-not-allowed border border-gray-800"
                : "bg-[#141b2d] text-gray-300 hover:bg-[#1e293b] hover:text-white border border-gray-700"
                }`}
            >
              <FiChevronLeft size={16} />
            </button>

            {/* Các nút số trang */}
            {renderPaginationButtons().map((p, idx) => {
              if (p === "...") {
                return (
                  <span key={`dots-${idx}`} className="text-gray-500 px-1 font-bold">
                    ...
                  </span>
                );
              }

              const isPageActive = currentPage === p;
              return (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`w-9 h-9 rounded-lg font-bold transition-all text-xs ${isPageActive
                    ? "bg-[#182032] text-[#ffcc00] border border-[#ffcc00] shadow-[0_0_10px_rgba(255,204,0,0.3)]"
                    : "bg-[#141b2d] text-gray-300 hover:bg-[#1e293b] hover:text-white border border-gray-700/60"
                    }`}
                >
                  {p}
                </button>
              );
            })}

            {/* Nút Next > */}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${currentPage >= totalPages
                ? "bg-[#141b2d]/50 text-gray-600 cursor-not-allowed border border-gray-800"
                : "bg-[#141b2d] text-gray-300 hover:bg-[#1e293b] hover:text-white border border-gray-700"
                }`}
            >
              <FiChevronRight size={16} />
            </button>

            {/* PAGE [input] GO */}
            <form onSubmit={handleJumpPage} className="flex items-center gap-2 ml-3">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">PAGE</span>
              <input
                type="number"
                min="1"
                max={totalPages}
                value={jumpPageInput}
                onChange={(e) => setJumpPageInput(e.target.value)}
                className="w-12 h-9 bg-[#111726] border border-gray-700 rounded-lg text-center text-xs font-bold text-white focus:outline-none focus:border-[#00f2fe]"
              />
              <button
                type="submit"
                className="h-9 px-3 rounded-lg bg-[#141b2d] text-[#ffcc00] border border-[#ffcc00]/40 hover:bg-[#ffcc00] hover:text-black transition-all text-xs font-black shadow-sm"
              >
                GO
              </button>
            </form>
          </div>
        )}
      </div>

      {/* NÚT NỔI CHAT AI (FLOATING CHAT AI BUTTON) GÓC DƯỚI PHẢI */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setShowChatModal(!showChatModal)}
          className="group relative flex items-center gap-2.5 bg-gradient-to-r from-[#ff8800] to-[#ff5500] hover:from-[#ffa024] hover:to-[#ff6611] text-white px-5 py-3 rounded-full shadow-[0_4px_20px_rgba(255,102,0,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Icon Chat với chấm xanh online */}
          <div className="relative flex items-center justify-center">
            <BsChatDotsFill size={19} className="text-white drop-shadow" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#ff6600] rounded-full animate-pulse" />
          </div>
          <span className="font-extrabold text-[14.5px] tracking-wide drop-shadow">Chat AI</span>
        </button>

        {/* CỬA SỔ HỘI THOẠI TRỢ LÝ AI (CHAT AI MODAL) */}
        {showChatModal && (
          <div className="absolute bottom-16 right-0 w-[330px] sm:w-[380px] bg-[#101524] border border-gray-700 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-50 animate-in fade-in slide-in-from-bottom-5 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#ff7700] to-[#ff4400] p-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <BsChatDotsFill size={18} />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">FilmQ AI Assistant</h4>
                  <span className="text-[10px] text-white/80">Trợ lý tìm và gợi ý phim thông minh</span>
                </div>
              </div>
              <button
                onClick={() => setShowChatModal(false)}
                className="text-white/80 hover:text-white p-1 cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="px-3 pt-2.5 pb-1 flex items-center gap-1.5 overflow-x-auto text-[11px] border-b border-gray-800 bg-[#0d121f]">
              <button
                onClick={() => {
                  setInputChat("Gợi ý phim hài");
                }}
                className="px-2.5 py-1 rounded-full bg-[#1b2234] text-gray-300 hover:text-white hover:bg-gray-700 whitespace-nowrap cursor-pointer transition-colors"
              >
                🤣 Phim hài
              </button>
              <button
                onClick={() => {
                  setInputChat("Phim kinh dị rùng rợn");
                }}
                className="px-2.5 py-1 rounded-full bg-[#1b2234] text-gray-300 hover:text-white hover:bg-gray-700 whitespace-nowrap cursor-pointer transition-colors"
              >
                👻 Phim kinh dị
              </button>
              <button
                onClick={() => {
                  setInputChat("Phim Hồng Kông");
                }}
                className="px-2.5 py-1 rounded-full bg-[#1b2234] text-gray-300 hover:text-white hover:bg-gray-700 whitespace-nowrap cursor-pointer transition-colors"
              >
                🥋 Phim Hồng Kông
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="p-3.5 h-[250px] overflow-y-auto flex flex-col gap-3 text-xs bg-[#0b0f1a]">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${msg.sender === "user"
                      ? "bg-[#ff6600] text-white rounded-br-none shadow-md"
                      : "bg-[#1b2234] text-gray-200 border border-gray-700 rounded-bl-none shadow-md"
                      }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input Footer */}
            <form onSubmit={handleSendChat} className="p-2.5 bg-[#101524] border-t border-gray-800 flex items-center gap-2">
              <input
                type="text"
                value={inputChat}
                onChange={(e) => setInputChat(e.target.value)}
                placeholder="Hỏi AI về phim, thể loại hoặc diễn viên..."
                className="flex-1 bg-[#1a2133] text-white text-xs px-3.5 py-2 rounded-full border border-gray-700 focus:outline-none focus:border-[#ff6600]"
              />
              <button
                type="submit"
                className="w-8 h-8 rounded-full bg-[#ff6600] text-white flex items-center justify-center hover:bg-[#ff7711] transition-colors shrink-0 cursor-pointer shadow-sm"
              >
                <BsSendFill size={12} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
