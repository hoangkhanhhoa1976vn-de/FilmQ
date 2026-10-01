import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import "./Slidebanner.css";

// import required modules
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { MoviesContext } from "../../../contexts/MovieProvider";

export default function Slidebanner() {
  const movies = useContext(MoviesContext);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="banner">
      <Swiper
        style={{
          "--swiper-navigation-color": "#fff",
          "--swiper-pagination-color": "#fff",
        }}
        loop={true}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper2"
      >
        {movies?.slice(0,6).map((row, index) => (
          <SwiperSlide key={index}>
            <Link to="/detail" className="block w-full h-full">
              <img src={row.imgUrl} className="w-full h-full object-cover" />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={10}
        slidesPerView={6}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper"
      >
        {movies?.slice(0,6).map((row, index) => (
          <SwiperSlide key={index}>
            <img  src={row.imgUrl} />
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}
