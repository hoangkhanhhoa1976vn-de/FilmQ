import React, { useContext } from "react";
import Slidebanner from "../slides/Slidebanner";
import SlideTop from "../slides/SlideTop";
import SlideMovie from "../slides/SlideMovie";
import Slidecountry from "../slides/SlideCountry";
import Slidenewfilm from "../slides/Slidenewfilm";
import Slidehistoryfilm from "../slides/Slidehistoryfilm";
import SlideRanking from "../slides/SlideRanking";
import Slideupcoming from "../slides/Slideupcoming";
import SlideHongKong from "../slides/SlideHongKong";
import { MoviesContext } from "../../../contexts/MovieProvider";

function Main() {
    const movies = useContext(MoviesContext);
  return (
    <div className="bg-[#0b101e] w-full min-h-screen pb-10">
      <Slidebanner />
      <SlideMovie />
      <div className=" bg-[#1a1d29] rounded-2xl overflow-hidden shadow-lg border border-gray-800/50">
        <Slidecountry movies={movies} titleGradient={"text-red"} title={"Phim Trung  \n Quốc mới"} />
         <Slidecountry movies={movies}   titleGradient={"text-red"} title={"Phim Hàn \n Quốc mới"} />
          <Slidecountry movies={movies} titleGradient={"text-red"}  title={"Phim Nhật \n  Bản mới"} />
      </div>
      <SlideTop />
      <Slidenewfilm />
      <SlideRanking />
      <Slideupcoming />
      <Slidehistoryfilm />
      <SlideHongKong />
    </div>
  );
}

export default Main;
