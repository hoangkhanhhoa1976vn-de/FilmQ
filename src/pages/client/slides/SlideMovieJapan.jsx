import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiCalendar, FiEye } from 'react-icons/fi';
import { FaClock } from 'react-icons/fa';

const dummyMovies = [
  {
    id: 1,
    title: "Thần Tượng Luyện Kim",
    subtitle: "Fullmetal Alchemist Brotherhood",
    image: "https://picsum.photos/400/225?random=11",
    type: "PLUS",
    typeColor: "bg-yellow-500 text-black",
    country: "JAPAN",
    countryColor: "bg-pink-500",
    year: "2009",
    duration: "24 Phút",
    views: "123",
  },
  {
    id: 2,
    title: "Thất Nghiệp Chuyển Sinh",
    subtitle: "Mushoku Tensei: Jobless Reincarnation",
    image: "https://picsum.photos/400/225?random=12",
    type: "BASIC",
    typeColor: "bg-blue-400 text-white",
    country: "JAPAN",
    countryColor: "bg-pink-500",
    year: "2021",
    duration: "24 Phút",
    views: "161",
  },
  {
    id: 3,
    title: "Sự Trỗi Dậy Của Khiên Anh Hùng",
    subtitle: "Tate no Yuusha no Nariagari",
    image: "https://picsum.photos/400/225?random=13",
    type: "PLUS",
    typeColor: "bg-yellow-500 text-black",
    country: "JAPAN",
    countryColor: "bg-pink-500",
    year: "2019",
    duration: "24 Phút",
    views: "106",
  },
  {
    id: 4,
    title: "Chuyển Sinh Thành Slime",
    subtitle: "Tensei shitara Slime Datta Ken",
    image: "https://picsum.photos/400/225?random=14",
    type: "FREE",
    typeColor: "bg-gray-500 text-white",
    country: "JAPAN",
    countryColor: "bg-pink-500",
    year: "2018",
    duration: "23 Phút",
    views: "106",
  },
  {
    id: 5,
    title: "Naruto Shippuden",
    subtitle: "Naruto: Hurricane Chronicles",
    image: "https://picsum.photos/400/225?random=15",
    type: "PLUS",
    typeColor: "bg-yellow-500 text-black",
    country: "JAPAN",
    countryColor: "bg-pink-500",
    year: "2007",
    duration: "24 Phút",
    views: "999",
  }
];

function SlideMovieJapan() {
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <div className="w-full bg-[#0b101e] py-8 px-6">
      <div className="flex flex-col md:flex-row bg-[#1a1d29] rounded-2xl overflow-hidden shadow-lg border border-gray-800/50">
        
        {/* Left Section: Title & Button */}
        <div className="w-full md:w-[22%] p-8 flex flex-col justify-center border-r border-gray-800/30">
          <h2 className="text-3xl font-bold leading-tight bg-gradient-to-br from-pink-400 to-pink-200 bg-clip-text text-transparent mb-6 drop-shadow-md">
            Phim Nhật<br/>Bản mới
          </h2>
          <button className="flex items-center justify-between bg-[#2a2e3a] hover:bg-[#343946] text-gray-300 text-xs font-bold py-2.5 px-4 rounded-full transition-colors w-fit gap-3 border border-gray-700 shadow-sm">
            <span>KHÁM PHÁ</span>
            <FiChevronRight size={14} className="text-gray-400" />
          </button>
        </div>

        {/* Right Section: Swiper Slider */}
        <div className="w-full md:w-[78%] relative group p-6">
          <Swiper
            modules={[Navigation]}
            onSwiper={setSwiperInstance}
            spaceBetween={20}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              768: { slidesPerView: 2.5 },
              1024: { slidesPerView: 3.5 },
              1280: { slidesPerView: 4 },
            }}
            className="w-full"
          >
            {dummyMovies.map((movie) => (
              <SwiperSlide key={movie.id} className="py-2">
                <div className="flex flex-col group/card cursor-pointer">
                  {/* Image Container */}
                  <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border-2 border-transparent transition-all duration-300 group-hover/card:border-yellow-400 group-hover/card:shadow-[0_0_15px_rgba(250,204,21,0.4)] mb-4">
                    <img 
                      src={movie.image} 
                      alt={movie.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                    />
                    
                    {/* Badges */}
                    <div className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-[4px] text-[10px] font-bold ${movie.typeColor} shadow-sm`}>
                      {movie.type}
                    </div>
                    <div className={`absolute bottom-2 left-2 px-2.5 py-0.5 rounded-[4px] text-[10px] font-bold text-white uppercase ${movie.countryColor} shadow-sm`}>
                      {movie.country}
                    </div>
                  </div>

                  {/* Info Container */}
                  <div className="flex flex-col items-center text-center px-1">
                    <h3 className="text-white font-bold text-[15px] line-clamp-1 mb-1 transition-colors duration-300 group-hover/card:text-yellow-400">
                      {movie.title}
                    </h3>
                    <p className="text-gray-400 text-[11px] line-clamp-1 mb-3 font-medium">
                      {movie.subtitle}
                    </p>

                    {/* Pills row (3 items) */}
                    <div className="flex items-center justify-center gap-2 flex-wrap w-full">
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#2a7bfe] text-white text-[10px] font-bold shadow-sm">
                        <FiCalendar size={10} />
                        <span>{movie.year}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#eab308] text-black text-[10px] font-bold shadow-sm">
                        <FaClock size={10} />
                        <span>{movie.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#d946ef] text-white text-[10px] font-bold shadow-sm">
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
            className="absolute right-2 top-1/2 -translate-y-[80%] z-20 w-10 h-10 rounded-full bg-[#1e2332]/90 backdrop-blur border border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
          >
            <FiChevronRight size={20} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default SlideMovieJapan;
