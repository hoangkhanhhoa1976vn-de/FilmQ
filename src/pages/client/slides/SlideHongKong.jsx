import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiCalendar, FiEye } from 'react-icons/fi';
import { FaClock } from 'react-icons/fa';

const hkFilms = [
  {
    id: 1,
    title: "Thần Tượng Luyện Kim",
    subtitle: "Fullmetal Alchemist Brotherhood",
    image: "https://picsum.photos/400/600?random=131",
    type: "PLUS",
    typeColor: "bg-[#ffb800] text-black",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#ff1a75] text-white",
    duration: "24",
    year: "2009",
    views: "133"
  },
  {
    id: 2,
    title: "Thất Nghiệp Chuyển Sinh",
    subtitle: "Mushoku Tensei: Jobless Reincarnation",
    image: "https://picsum.photos/400/600?random=132",
    type: "BASIC",
    typeColor: "bg-[#00c8ff] text-white",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#ff1a75] text-white",
    duration: "24",
    year: "2021",
    views: "177"
  },
  {
    id: 3,
    title: "Monta Trong Dải Ngân Hà",
    subtitle: "Monta in the Galaxy",
    image: "https://picsum.photos/400/600?random=133",
    type: "FREE",
    typeColor: "bg-[#64748b] text-white",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#eab308] text-white",
    duration: "25",
    year: "2023",
    views: "119"
  },
  {
    id: 4,
    title: "Thâm Hải",
    subtitle: "Deep Sea",
    image: "https://picsum.photos/400/600?random=134",
    type: "FREE",
    typeColor: "bg-[#64748b] text-white",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#ef4444] text-white",
    duration: "117",
    year: "2023",
    views: "110"
  },
  {
    id: 5,
    title: "La Tiểu Hắc Chiến Ký",
    subtitle: "The Legend of Hei",
    image: "https://picsum.photos/400/600?random=135",
    type: "PREMIUM",
    typeColor: "bg-[#d946ef] text-white",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#ef4444] text-white",
    duration: "101",
    year: "2019",
    views: "106"
  },
  {
    id: 6,
    title: "Sự Trỗi Dậy Của Khiên Anh...",
    subtitle: "Tate no Yuusha no Nariagari",
    image: "https://picsum.photos/400/600?random=136",
    type: "PLUS",
    typeColor: "bg-[#ffb800] text-black",
    country: "HỒNG KÔNG",
    countryColor: "bg-[#ff1a75] text-white",
    duration: "24",
    year: "2019",
    views: "110"
  }
];

function SlideHongKong() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <div className="w-full bg-[#0b101e] py-10 px-6 overflow-hidden">
      {/* Header section */}
      <div className="flex items-center gap-3 mb-8 ml-2">
        <h2 className="text-[28px] font-bold tracking-wide flex items-center gap-2 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
          <span className="bg-gradient-to-r from-[#ff00a0] to-[#d946ef] bg-clip-text text-transparent">Điện Ảnh Hồng Kông</span>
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
          slidesPerView={2.2}
          breakpoints={{
            640: { slidesPerView: 3.2 },
            768: { slidesPerView: 4.2 },
            1024: { slidesPerView: 5.2 },
            1280: { slidesPerView: 6 },
          }}
          className="w-full !pb-8"
        >
          {hkFilms.map((movie) => (
            <SwiperSlide key={movie.id} className="py-2">
              <div className="flex flex-col group/card cursor-pointer">
                
                {/* Image Wrapper */}
                <div className="relative mb-4 w-full">
                  
                  {/* Portrait Image */}
                  <div className="w-full aspect-[2/3] rounded-xl overflow-hidden border border-[#1e293b] shadow-lg transition-transform duration-300 group-hover/card:border-pink-500 group-hover/card:shadow-[0_0_15px_rgba(236,72,153,0.4)]">
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                    />
                    
                    {/* Top Right Badge (Type) */}
                    <div className={`absolute top-2 right-2 px-3 py-0.5 rounded-[4px] text-[10px] font-extrabold shadow-md ${movie.typeColor}`}>
                      {movie.type}
                    </div>
                    
                    {/* Bottom Left Badges */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1">
                      {/* Country */}
                      <div className={`px-2 py-0.5 rounded-[4px] text-[9px] font-extrabold shadow-md uppercase ${movie.countryColor}`}>
                        {movie.country}
                      </div>
                      {/* Duration */}
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#ffb800] text-black text-[9px] font-extrabold shadow-md">
                        <FaClock size={9} />
                        <span>{movie.duration}</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Text Info */}
                <div className="flex flex-col items-center text-center px-1">
                  <h3 className="text-white font-bold text-[14px] line-clamp-1 mb-1 transition-colors duration-300 group-hover/card:text-pink-400">
                    {movie.title}
                  </h3>
                  <p className="text-gray-400 text-[10px] line-clamp-1 mb-3 font-medium">
                    {movie.subtitle}
                  </p>

                  {/* Pills Row */}
                  <div className="flex items-center justify-center gap-2 flex-wrap w-full">
                    
                    {/* Year */}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0ea5e9] text-white text-[10px] font-bold shadow-sm">
                      <FiCalendar size={10} />
                      <span>{movie.year}</span>
                    </div>
                    
                    {/* Views */}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d946ef] text-white text-[10px] font-bold shadow-sm">
                      <FiEye size={10} />
                      <span>{movie.views}</span>
                    </div>
                    
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Button (Next) */}
        <div 
          onClick={() => swiperInstance?.slideNext()}
          className="absolute right-0 top-[40%] -translate-y-1/2 translate-x-3 z-20 w-9 h-9 rounded-full bg-[#1e2332]/90 backdrop-blur-sm border border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
        >
          <FiChevronRight size={18} />
        </div>
      </div>
    </div>
  );
}

export default SlideHongKong;
