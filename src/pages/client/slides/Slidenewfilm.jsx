import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiCalendar, FiEye } from 'react-icons/fi';
import { FaTicketAlt } from 'react-icons/fa';

const newFilms = [
  {
    id: 1,
    title: "Thần Tượng Luyện Kim",
    subtitle: "Fullmetal Alchemist Brotherhood",
    landscape: "https://picsum.photos/600/337?random=61",
    portrait: "https://picsum.photos/400/600?random=71",
    type: "PLUS",
    typeColor: "bg-[#ffb800] text-black",
    country: "JAPAN",
    countryColor: "bg-[#ff1a75] text-white",
    year: "2009",
    price: "45000 VNĐ",
    views: "131"
  },
  {
    id: 2,
    title: "Thất Nghiệp Chuyển Sinh",
    subtitle: "Mushoku Tensei: Jobless Reincarnation",
    landscape: "https://picsum.photos/600/337?random=62",
    portrait: "https://picsum.photos/400/600?random=72",
    type: "BASIC",
    typeColor: "bg-[#00c8ff] text-white",
    country: "JAPAN",
    countryColor: "bg-[#ff1a75] text-white",
    year: "2021",
    price: "45000 VNĐ",
    views: "177"
  },
  {
    id: 3,
    title: "Monta Trong Dải Ngân Hà",
    subtitle: "Monta in the Galaxy",
    landscape: "https://picsum.photos/600/337?random=63",
    portrait: "https://picsum.photos/400/600?random=73",
    type: "FREE",
    typeColor: "bg-[#64748b] text-white",
    country: "VIETNAM",
    countryColor: "bg-[#ff8c00] text-white",
    year: "2023",
    price: "0 VNĐ",
    views: "119"
  },
  {
    id: 4,
    title: "Thâm Hải",
    subtitle: "Deep Sea",
    landscape: "https://picsum.photos/600/337?random=64",
    portrait: "https://picsum.photos/400/600?random=74",
    type: "FREE",
    typeColor: "bg-[#64748b] text-white",
    country: "CHINA",
    countryColor: "bg-[#ff1a1a] text-white",
    year: "2023",
    price: "0 VNĐ",
    views: "110"
  },
  {
    id: 5,
    title: "Đấu Phá Thương Khung",
    subtitle: "Battle Through the Heavens",
    landscape: "https://picsum.photos/600/337?random=65",
    portrait: "https://picsum.photos/400/600?random=75",
    type: "PREMIUM",
    typeColor: "bg-[#d946ef] text-white",
    country: "CHINA",
    countryColor: "bg-[#ff1a1a] text-white",
    year: "2018",
    price: "25000 VNĐ",
    views: "250"
  }
];

function Slidenewfilm() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <div className="w-full bg-[#0b101e] py-10 px-6 overflow-hidden">
      {/* Header section */}
      <div className="flex items-center gap-3 mb-10 ml-2">
        <h2 className="text-[28px] font-bold tracking-wide flex items-center gap-2">
          <span className="text-[#fbbf24]">Mãn Nhãn</span>
          <span className="text-white">với</span>
          <span className="text-[#ec4899]">Phim Chiếu Rạp</span>
        </h2>
        <div className="w-7 h-7 rounded-full border border-gray-600 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors ml-1">
          <FiChevronRight className="text-gray-300" size={16} />
        </div>
      </div>

      {/* Swiper Slider */}
      <div className="relative group">
        <Swiper
          modules={[Navigation]}
          onSwiper={setSwiperInstance}
          spaceBetween={20}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
          }}
          className="w-full !pb-8"
        >
          {newFilms.map((movie) => (
            <SwiperSlide key={movie.id}>
              <Link to="/detail" className="flex flex-col group/card cursor-pointer block">
                
                {/* Image Wrapper */}
                <div className="relative mb-6 w-full">
                  
                  {/* Landscape Image */}
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#334155] shadow-lg transition-transform duration-300 group-hover/card:border-gray-400 group-hover/card:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                    <img 
                      src={movie.landscape} 
                      alt={movie.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                    />
                    
                    {/* Top Right Badge (Type) */}
                    <div className={`absolute top-2 right-2 px-3 py-0.5 rounded-[4px] text-[10px] font-extrabold shadow-md ${movie.typeColor}`}>
                      {movie.type}
                    </div>
                    
                    {/* Bottom Right Badge (Country) */}
                    <div className={`absolute bottom-2 right-2 px-3 py-0.5 rounded-[4px] text-[10px] font-extrabold shadow-md ${movie.countryColor}`}>
                      {movie.country}
                    </div>
                  </div>

                  {/* Inset Portrait Image */}
                  <div className="absolute -bottom-5 left-4 w-[26%] aspect-[2/3] rounded-lg overflow-hidden border-2 border-[#1e293b] shadow-2xl z-10 transition-transform duration-300 group-hover/card:scale-105 group-hover/card:-translate-y-1 group-hover/card:border-gray-400">
                    <img 
                      src={movie.portrait} 
                      alt={movie.title + " poster"} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Text Info */}
                <div className="flex flex-col items-center text-center mt-2 px-2">
                  <h3 className="text-white font-bold text-[16px] line-clamp-1 mb-1 transition-colors duration-300 group-hover/card:text-[#fbbf24]">
                    {movie.title}
                  </h3>
                  <p className="text-gray-400 text-[11px] line-clamp-1 mb-3 font-medium">
                    {movie.subtitle}
                  </p>

                  {/* Pills Row */}
                  <div className="flex items-center justify-center gap-2 flex-wrap w-full">
                    
                    {/* Year */}
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#8b5cf6] text-white text-[10px] font-bold shadow-sm">
                      <FiCalendar size={10} />
                      <span>{movie.year}</span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f59e0b] text-white text-[10px] font-bold shadow-sm">
                      <FaTicketAlt size={10} />
                      <span>{movie.price}</span>
                    </div>
                    
                    {/* Views */}
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#d946ef] text-white text-[10px] font-bold shadow-sm">
                      <FiEye size={10} />
                      <span>{movie.views}</span>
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
          className="absolute right-0 top-[35%] -translate-y-1/2 translate-x-3 z-20 w-10 h-10 rounded-full bg-[#1e2332]/90 backdrop-blur-sm border border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
        >
          <FiChevronRight size={20} />
        </div>
      </div>
    </div>
  );
}

export default Slidenewfilm;
