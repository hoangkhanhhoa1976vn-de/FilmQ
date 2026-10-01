import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiList, FiEye } from 'react-icons/fi';
import { FaTicketAlt } from 'react-icons/fa';

const topMovies = [
  {
    id: 1,
    rank: 1,
    title: "Thần Tượng Luyện Kim",
    subtitle: "Fullmetal Alchemist Brotherhood",
    image: "https://picsum.photos/400/600?random=51",
    type: "PLUS",
    typeColor: "bg-yellow-500 text-black",
    pd: "61", tm: "18", lt: "20",
    price: "45000 VNĐ",
    episodes: "64 Tập",
    views: "123",
  },
  {
    id: 2,
    rank: 2,
    title: "Thất Nghiệp Chuyển Sinh",
    subtitle: "Mushoku Tensei Jobless Reincarnation",
    image: "https://picsum.photos/400/600?random=52",
    type: "BASIC",
    typeColor: "bg-cyan-400 text-white",
    pd: "23", tm: "23", lt: "23",
    price: "45000 VNĐ",
    episodes: "23 Tập",
    views: "161",
  },
  {
    id: 3,
    rank: 3,
    title: "Monta Trong Dải Ngân Hà",
    subtitle: "Monta in the Galaxy",
    image: "https://picsum.photos/400/600?random=53",
    type: "FREE",
    typeColor: "bg-gray-400 text-white",
    pd: "24", tm: "24", lt: "24",
    price: "0 VNĐ",
    episodes: "24 Tập",
    views: "113",
  },
  {
    id: 4,
    rank: 4,
    title: "Thâm Hải",
    subtitle: "Deep Sea",
    image: "https://picsum.photos/400/600?random=54",
    type: "FREE",
    typeColor: "bg-gray-400 text-white",
    pd: "1", tm: "1", lt: "1",
    price: "0 VNĐ",
    episodes: "1 Tập",
    views: "108",
  },
  {
    id: 5,
    rank: 5,
    title: "La Tiểu Hắc Chiến Ký",
    subtitle: "The Legend of Hei",
    image: "https://picsum.photos/400/600?random=55",
    type: "PREMIUM",
    typeColor: "bg-pink-600 text-white",
    pd: "1", tm: "1", lt: "1",
    price: "25000 VNĐ",
    episodes: "1 Tập",
    views: "104",
  },
  {
    id: 6,
    rank: 6,
    title: "Sự Trỗi Dậy Của Khiên Anh...",
    subtitle: "Tate no Yuusha no Nariagari",
    image: "https://picsum.photos/400/600?random=56",
    type: "PLUS",
    typeColor: "bg-yellow-500 text-black",
    pd: "25", tm: "2", lt: "10",
    price: "25000 VNĐ",
    episodes: "25 Tập",
    views: "106",
  },
  {
    id: 7,
    rank: 7,
    title: "Đấu Phá Thương Khung",
    subtitle: "Battle Through the Heavens",
    image: "https://picsum.photos/400/600?random=57",
    type: "BASIC",
    typeColor: "bg-cyan-400 text-white",
    pd: "12", tm: "5", lt: "8",
    price: "15000 VNĐ",
    episodes: "12 Tập",
    views: "204",
  }
];

function getRankColor(rank) {
  if (rank === 1) return "text-red-500";
  if (rank === 2) return "text-orange-500";
  if (rank === 3) return "text-yellow-400";
  return "text-pink-500";
}

function Slidetop() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <div className="w-full bg-[#0b101e] py-8 px-6 overflow-hidden">
      {/* Header section */}
      <div className="flex items-center mb-8 ml-2">
        <h2 className="text-3xl font-bold">
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Top 10 phim bộ hôm </span>
          <span className="text-white">nay</span>
        </h2>
      </div>

      {/* Swiper Slider */}
      <div className="relative group px-2 mt-4">
        <Swiper
          modules={[Navigation]}
          onSwiper={setSwiperInstance}
          spaceBetween={20}
          slidesPerView={1.5}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            768: { slidesPerView: 3.5 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          className="w-full !pb-8 !pt-2"
        >
          {topMovies.map((movie) => (
            <SwiperSlide key={movie.id} className="py-2">
              <Link to={`/detail/${movie.id}`} className="flex flex-col group/card cursor-pointer block">
                
                {/* 3D Skewed Image Container */}
                <div className="relative w-full aspect-[2/3] mb-4">
                  {/* The skewed background/border wrapper */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden transform -skew-y-3 bg-gray-800 border-2 border-transparent transition-all duration-300 group-hover/card:border-pink-500 group-hover/card:shadow-[0_0_20px_rgba(236,72,153,0.4)]">
                    {/* The un-skewed image inside */}
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      className="w-full h-full object-cover transform skew-y-3 scale-[1.15] transition-transform duration-500 group-hover/card:scale-[1.25]"
                    />
                    
                    {/* Dark gradient overlay for bottom tags */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b101e] via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Badges and Tags (Horizontal, placed on top of the skewed container) */}
                  <div className="absolute bottom-4 left-0 w-full flex flex-col items-center gap-2">
                    {/* Type Badge */}
                    <div className={`px-4 py-0.5 rounded-full text-[10px] font-bold uppercase shadow-lg border border-white/20 ${movie.typeColor}`}>
                      {movie.type}
                    </div>
                    
                    {/* PD / TM / LT Tags */}
                    <div className="flex items-center gap-1.5">
                      <span className="bg-[#1a4a5e]/80 border border-[#2db2d0] text-[#2db2d0] text-[9px] font-bold px-1.5 py-0.5 rounded-sm backdrop-blur-sm">
                        PD.{movie.pd}
                      </span>
                      <span className="bg-[#1a4a5e]/80 border border-[#2db2d0] text-[#2db2d0] text-[9px] font-bold px-1.5 py-0.5 rounded-sm backdrop-blur-sm">
                        TM.{movie.tm}
                      </span>
                      <span className="bg-[#1a4a5e]/80 border border-[#2db2d0] text-[#2db2d0] text-[9px] font-bold px-1.5 py-0.5 rounded-sm backdrop-blur-sm">
                        LT.{movie.lt}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Info Container (Rank + Text) */}
                <div className="flex items-start gap-3 px-1">
                  {/* Rank Number */}
                  <div className={`text-4xl font-black italic tracking-tighter ${getRankColor(movie.rank)} drop-shadow-md`}>
                    {movie.rank}
                  </div>
                  
                  {/* Text Info */}
                  <div className="flex flex-col flex-1 pt-1 overflow-hidden">
                    <h3 className="text-white font-bold text-[14px] line-clamp-1 mb-0.5 transition-colors duration-300 group-hover/card:text-pink-400">
                      {movie.title}
                    </h3>
                    <p className="text-gray-400 text-[10px] line-clamp-1 mb-2 font-medium">
                      {movie.subtitle}
                    </p>

                    {/* Stats Row */}
                    <div className="flex items-center gap-3 w-full">
                      <div className="flex items-center gap-1 text-[#fbbf24] text-[9px] font-bold">
                        <FaTicketAlt size={9} />
                        <span>{movie.price}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#22d3ee] text-[9px] font-bold">
                        <FiList size={9} />
                        <span>{movie.episodes}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#c084fc] text-[9px] font-bold">
                        <FiEye size={9} />
                        <span>{movie.views}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Button (Next) */}
        <div 
          onClick={() => swiperInstance?.slideNext()}
          className="absolute right-0 top-[40%] -translate-y-1/2 translate-x-2 z-20 w-9 h-9 rounded-full bg-[#1e2332]/90 backdrop-blur border border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
        >
          <FiChevronRight size={18} />
        </div>
      </div>
    </div>
  );
}

export default Slidetop;
