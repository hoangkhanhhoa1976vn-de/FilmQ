import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FiChevronRight, FiCalendar, FiList, FiEye } from 'react-icons/fi';
import { FaShieldAlt } from 'react-icons/fa';
import { MoviesContext } from '../../../contexts/MovieProvider';

function SlideMovie() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const movies = useContext(MoviesContext);
  return (
    <div className="w-full bg-[#0b101e] py-8 px-6 overflow-hidden">
      {/* Header section */}
      <div className="flex items-center gap-3 mb-6 ml-2">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
          Phim Điện Ảnh Mới Cóng
        </h2>
        <div className="w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors">
          <FiChevronRight className="text-gray-300" size={14} />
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
            1024: { slidesPerView: 4 },
          }}
          className="w-full"
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.id} className="py-2">
              <Link to={`/detail/${movie.id}`} className="flex flex-col group/card cursor-pointer block">
                {/* Image Container */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border-2 border-transparent transition-all duration-300 group-hover/card:border-yellow-400 group-hover/card:shadow-[0_0_15px_rgba(250,204,21,0.4)] mb-4">
                  <img 
                    src={movie.imgUrl} 
                    alt="#"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                  
                  {/* Badges */}
                  <div className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-[4px] text-[10px] font-bold ${movie.typeColor}`}>
                    {movie.type}
                  </div>
                  <div className={`absolute bottom-2 left-2 px-2.5 py-0.5 rounded-[4px] text-[10px] font-bold text-white uppercase ${movie.countryColor}`}>
                    {movie.country}
                  </div>
                </div>

                {/* Info Container */}
                <div className="flex flex-col items-center text-center px-1">
                  <h3 className="text-white font-bold text-[17px] line-clamp-1 mb-1 transition-colors duration-300 group-hover/card:text-yellow-400">
                    {movie.name}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-1 mb-3 font-medium">
                    {movie.subtitle}
                  </p>

                  {/* Pills row */}
                  <div className="flex items-center justify-center gap-2 flex-wrap w-full">
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#2a7bfe] text-white text-[11px] font-bold shadow-sm">
                      <FiCalendar size={11} />
                      <span>{movie.year}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#ff5500] text-white text-[11px] font-bold shadow-sm">
                      <FaShieldAlt size={11} />
                      <span>{movie.age}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#00c968] text-white text-[11px] font-bold shadow-sm">
                      <FiList size={11} />
                      <span>{movie.episodes}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#b700ff] text-white text-[11px] font-bold shadow-sm">
                      <FiEye size={11} />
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
          className="absolute right-0 top-[40%] -translate-y-1/2 translate-x-4 z-20 w-10 h-10 rounded-full bg-[#1e2332]/80 backdrop-blur-sm border border-gray-600 flex items-center justify-center cursor-pointer text-white hover:bg-gray-700 transition-colors opacity-0 group-hover:opacity-100 shadow-lg"
        >
          <FiChevronRight size={20} />
        </div>
      </div>
    </div>
  );
}

export default SlideMovie;
