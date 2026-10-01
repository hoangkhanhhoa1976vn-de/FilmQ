import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiEye, FiHeart, FiInfo } from 'react-icons/fi';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

const historyFilms = [
  {
    id: 1,
    title: "Soul Land",
    type: "Phim Bộ",
    quality: "Premium",
    episodes: "260 Tập",
    duration: "20 Phút",
    views: "100",
    genres: ["Hành Động", "Kỳ Ảo", "Phiêu Lưu", "Tình Cảm"],
    description: "Đường Tam là một đệ tử ngoại môn xuất chúng, sau khi nhảy xuống vực sâu đã xuyên không đến đại lục kỳ diệu, nơi cậu bắt đầu hành trình tu luyện võ hồn vô cùng gian nan nhằm bảo vệ những người thân yêu và báo thù cho người mẹ quá cố.",
    banner: "https://picsum.photos/1200/500?random=81",
    thumb: "https://picsum.photos/200/300?random=91",
  },
  {
    id: 2,
    title: "Na Tra: Ma Đồng",
    type: "Phim Lẻ",
    quality: "Free",
    episodes: "1 Tập",
    duration: "110 Phút",
    views: "250",
    genres: ["Hành Động", "Thần Thoại"],
    description: "Câu chuyện về Na Tra, một cậu bé mang trong mình sức mạnh ma quỷ nhưng lại khao khát được làm người tốt, chống lại số phận để bảo vệ gia đình và người dân Trần Đường Quan.",
    banner: "https://picsum.photos/1200/500?random=82",
    thumb: "https://picsum.photos/200/300?random=92",
  },
  {
    id: 3,
    title: "Spirited Away",
    type: "Phim Lẻ",
    quality: "Premium",
    episodes: "1 Tập",
    duration: "125 Phút",
    views: "999",
    genres: ["Kỳ Ảo", "Phiêu Lưu", "Gia Đình"],
    description: "Cô bé Chihiro vô tình lạc vào một thế giới linh hồn kỳ lạ. Để cứu cha mẹ bị biến thành heo, cô phải làm việc trong nhà tắm công cộng của mụ phù thủy Yubaba và tìm cách trở về thế giới con người.",
    banner: "https://picsum.photos/1200/500?random=83",
    thumb: "https://picsum.photos/200/300?random=93",
  },
  {
    id: 4,
    title: "Thâm Hải",
    type: "Phim Lẻ",
    quality: "Basic",
    episodes: "1 Tập",
    duration: "112 Phút",
    views: "150",
    genres: ["Tâm Lý", "Kỳ Ảo"],
    description: "Cô bé Thâm Hải mang trong mình nỗi buồn cô đơn, vô tình rơi vào một thế giới đại dương huyễn hoặc tuyệt đẹp, nơi cô gặp những sinh vật kỳ lạ và tìm thấy sự chữa lành cho tâm hồn.",
    banner: "https://picsum.photos/1200/500?random=84",
    thumb: "https://picsum.photos/200/300?random=94",
  },
  {
    id: 5,
    title: "Monta Trong Dải Ngân Hà",
    type: "Phim Bộ",
    quality: "Free",
    episodes: "24 Tập",
    duration: "20 Phút",
    views: "120",
    genres: ["Hài Hước", "Phiêu Lưu"],
    description: "Monta là một chú khỉ tinh nghịch, cùng nhóm bạn khám phá những hành tinh kỳ thú trong dải ngân hà, mang đến những tràng cười sảng khoái và những bài học ý nghĩa.",
    banner: "https://picsum.photos/1200/500?random=85",
    thumb: "https://picsum.photos/200/300?random=95",
  },
  {
    id: 6,
    title: "Đấu Phá Thương Khung",
    type: "Phim Bộ",
    quality: "Plus",
    episodes: "52 Tập",
    duration: "25 Phút",
    views: "300",
    genres: ["Hành Động", "Tu Tiên"],
    description: "Tiêu Viêm, thiên tài tu luyện từng mất hết sức mạnh, nay bắt đầu cuộc hành trình lấy lại vinh quang, trả thù những kẻ đã sỉ nhục mình và bước lên đỉnh cao của Đấu Khí Đại Lục.",
    banner: "https://picsum.photos/1200/500?random=86",
    thumb: "https://picsum.photos/200/300?random=96",
  },
  {
    id: 7,
    title: "Thất Nghiệp Chuyển Sinh",
    type: "Phim Bộ",
    quality: "Basic",
    episodes: "24 Tập",
    duration: "24 Phút",
    views: "210",
    genres: ["Isekai", "Phép Thuật"],
    description: "Một người đàn ông thất bại ở kiếp trước được tái sinh vào một thế giới phép thuật với cái tên Rudeus Greyrat. Anh quyết tâm sống một cuộc đời trọn vẹn và bảo vệ những người mình yêu thương.",
    banner: "https://picsum.photos/1200/500?random=87",
    thumb: "https://picsum.photos/200/300?random=97",
  },
  {
    id: 8,
    title: "La Tiểu Hắc Chiến Ký",
    type: "Phim Lẻ",
    quality: "Premium",
    episodes: "1 Tập",
    duration: "101 Phút",
    views: "180",
    genres: ["Hành Động", "Kỳ Ảo"],
    description: "Tiểu Hắc, một yêu tinh mèo bị mất nhà, bước vào cuộc phiêu lưu tìm kiếm nơi ở mới. Cậu bị cuốn vào cuộc chiến giữa yêu tinh và con người, từ đó nhận ra ý nghĩa thực sự của sự chung sống.",
    banner: "https://picsum.photos/1200/500?random=88",
    thumb: "https://picsum.photos/200/300?random=98",
  },
];

function Slidehistoryfilm() {
  const [activeFilm, setActiveFilm] = useState(historyFilms[0]);

  return (
    <div className="w-full bg-[#0b101e] py-10 px-6 overflow-hidden">
      
      {/* Header section */}
      <div className="flex items-center gap-3 mb-6 ml-2">
        <h2 className="text-[28px] font-bold tracking-wide flex items-center gap-2">
          <span className="text-[#fbbf24]">Kho Tàng</span>
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Anime Mới Nhất</span>
        </h2>
        <div className="w-7 h-7 rounded-full border border-yellow-500 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors ml-1">
          <FiChevronRight className="text-yellow-500" size={16} />
        </div>
      </div>

      {/* Main Banner Container */}
      <div className="relative w-full h-[450px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gray-900 border border-gray-800 transition-all duration-500">
        
        {/* Background Image (fades on change) */}
        <img 
          key={activeFilm.id} // Forces re-render/animation on change
          src={activeFilm.banner} 
          alt={activeFilm.title} 
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b101e] via-[#0b101e]/80 to-transparent w-full md:w-3/4 lg:w-2/3" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b101e]/90 via-transparent to-transparent h-1/2 mt-auto" />

        {/* Banner Content (Left side) */}
        <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16 w-full lg:w-[60%]">
          {/* Title */}
          <Link to="/detail">
            <h3 className="text-4xl lg:text-5xl font-black text-white mb-2 drop-shadow-lg hover:text-yellow-400 transition-colors">
              {activeFilm.title}
            </h3>
          </Link>
          
          {/* Type */}
          <p className="text-yellow-400 font-bold text-sm mb-5">
            {activeFilm.type}
          </p>

          {/* Info Tags Row 1 */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="border border-yellow-500 text-yellow-500 rounded px-2.5 py-0.5 text-[11px] font-bold">
              {activeFilm.quality}
            </span>
            <span className="border border-green-500 text-green-500 rounded px-2.5 py-0.5 text-[11px] font-bold">
              {activeFilm.episodes}
            </span>
            <span className="border border-purple-500 text-purple-400 rounded px-2.5 py-0.5 text-[11px] font-bold">
              {activeFilm.duration}
            </span>
            <span className="border border-purple-500 text-purple-400 rounded px-2.5 py-0.5 text-[11px] font-bold flex items-center gap-1">
              <FiEye size={10} /> {activeFilm.views}
            </span>
          </div>

          {/* Genres Row 2 */}
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            {activeFilm.genres.map((genre, idx) => (
              <span key={idx} className="bg-purple-600/90 text-white rounded px-3 py-1 text-[11px] font-bold shadow-sm">
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed line-clamp-3 lg:line-clamp-4 max-w-xl">
            {activeFilm.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mt-8">
            <Link to="/detail" className="w-12 h-12 shrink-0 bg-yellow-400 rounded-full flex items-center justify-center text-black hover:bg-yellow-300 hover:scale-110 transition-all shadow-[0_0_15px_rgba(250,204,21,0.5)]">
              <FaPlay size={16} className="ml-1" />
            </Link>
            
            {/* Pill Group for Heart and Info */}
            <div className="flex items-center bg-[#1a1d29]/80 backdrop-blur-sm border border-gray-600 rounded-full h-12">
              <button className="px-5 h-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors rounded-l-full border-r border-gray-600">
                <FiHeart size={20} />
              </button>
              <button className="px-5 h-full flex items-center justify-center text-cyan-400 hover:bg-white/10 transition-colors rounded-r-full">
                <FaInfoCircle size={20} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Thumbnails Swiper (Overlaps the bottom of the banner) */}
      <div className="w-full px-4 -mt-[70px] relative z-10 pb-8">
        <Swiper
          modules={[Navigation]}
          spaceBetween={10}
          slidesPerView="auto"
          centerInsufficientSlides={true}
          className="w-full !py-4"
        >
          {historyFilms.map((movie) => (
            <SwiperSlide key={movie.id} style={{ width: 'auto' }}>
              <div 
                onClick={() => setActiveFilm(movie)}
                className={`w-[90px] h-[135px] rounded-md overflow-hidden cursor-pointer transition-all duration-300 transform 
                  ${activeFilm.id === movie.id 
                    ? 'border-2 border-yellow-400 scale-[1.15] shadow-[0_0_15px_rgba(250,204,21,0.6)] z-20' 
                    : 'border border-transparent opacity-60 hover:opacity-100 hover:-translate-y-1'
                  }`}
              >
                <img 
                  src={movie.thumb} 
                  alt={movie.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
}

export default Slidehistoryfilm;
