import React from 'react';
import { Link } from 'react-router-dom';
import { BiMessageSquareDetail } from 'react-icons/bi';
import { FaHeart, FaBolt } from 'react-icons/fa';
import { FiTrendingUp, FiMinus } from 'react-icons/fi';

const activeMovies = [
  { id: 1, rank: 1, title: "Monta Trong Dải Ngân Hà", subtitle: "5 bình luận", thumb: "https://picsum.photos/100/150?random=111", trend: "up" },
  { id: 2, rank: 2, title: "Thất Nghiệp Chuyển Sinh", subtitle: "2 bình luận", thumb: "https://picsum.photos/100/150?random=112", trend: "up" },
  { id: 3, rank: 3, title: "Kẻ Giả Mạo", subtitle: "2 bình luận", thumb: "https://picsum.photos/100/150?random=113", trend: "up" },
];

const favoriteMovies = [
  { id: 4, rank: 1, title: "Thất Nghiệp Chuyển Sinh", subtitle: "2 lượt thích", thumb: "https://picsum.photos/100/150?random=114", trend: "neutral" },
  { id: 5, rank: 2, title: "Thần Tượng Luyện Kim", subtitle: "1 lượt thích", thumb: "https://picsum.photos/100/150?random=115", trend: "neutral" },
  { id: 6, rank: 3, title: "La Tiểu Hắc Chiến Ký", subtitle: "1 lượt thích", thumb: "https://picsum.photos/100/150?random=116", trend: "neutral" },
];

const recentComments = [
  { id: 1, name: "Manh", comment: "tuyệt vời", movie: "Thất Nghiệp Chuyển Sinh", time: "2 ngày trước", avatar: "https://i.pravatar.cc/100?img=11" },
  { id: 2, name: "Manh", comment: "HAY", movie: "Thất Nghiệp Chuyển Sinh", time: "3 ngày trước", avatar: "https://i.pravatar.cc/100?img=12" },
  { id: 3, name: "Manh", comment: "DFBFGBFG", movie: "Cô Gà Mái Xổng Chuồng", time: "4 ngày trước", avatar: "https://i.pravatar.cc/100?img=13" },
];

function SlideRanking() {
  return (
    <div className="w-full bg-[#0b101e] px-6 py-6 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 bg-[#111526] rounded-xl overflow-hidden border border-[#1e293b] shadow-2xl">
        
        {/* Column 1: Sôi Nổi Nhất */}
        <div className="flex flex-col p-6 md:p-8 md:border-r border-[#1e293b]">
          <div className="flex items-center gap-2 text-yellow-500 font-bold uppercase text-sm mb-6">
            <BiMessageSquareDetail size={18} />
            <span>Sôi Nổi Nhất</span>
          </div>
          <div className="flex flex-col gap-5 flex-1">
            {activeMovies.map(movie => (
              <Link to="/detail" key={movie.id} className="flex items-center gap-4 group cursor-pointer">
                <span className="text-gray-400 font-bold w-4 text-center">{movie.rank}</span>
                {movie.trend === "up" ? (
                  <FiTrendingUp className="text-green-500 shrink-0" size={16} />
                ) : (
                  <FiMinus className="text-yellow-500 shrink-0" size={16} />
                )}
                <img src={movie.thumb} alt={movie.title} className="w-10 h-14 rounded object-cover border border-gray-700 group-hover:border-yellow-400 transition-colors" />
                <div className="flex flex-col flex-1">
                  <h4 className="text-white font-semibold text-[13px] line-clamp-1 group-hover:text-yellow-400 transition-colors">
                    {movie.title}
                  </h4>
                  <p className="text-gray-400 text-[11px] mt-1">{movie.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <span className="text-white font-bold text-xs hover:text-yellow-400 cursor-pointer transition-colors">Xem thêm</span>
          </div>
        </div>

        {/* Column 2: Yêu Thích Nhất */}
        <div className="flex flex-col p-6 md:p-8 md:border-r border-[#1e293b]">
          <div className="flex items-center gap-2 text-yellow-500 font-bold uppercase text-sm mb-6">
            <FaHeart size={16} />
            <span>Yêu Thích Nhất</span>
          </div>
          <div className="flex flex-col gap-5 flex-1">
            {favoriteMovies.map(movie => (
              <Link to="/detail" key={movie.id} className="flex items-center gap-4 group cursor-pointer">
                <span className="text-gray-400 font-bold w-4 text-center">{movie.rank}</span>
                {movie.trend === "up" ? (
                  <FiTrendingUp className="text-green-500 shrink-0" size={16} />
                ) : (
                  <FiMinus className="text-yellow-500 shrink-0" size={16} />
                )}
                <img src={movie.thumb} alt={movie.title} className="w-10 h-14 rounded object-cover border border-gray-700 group-hover:border-yellow-400 transition-colors" />
                <div className="flex flex-col flex-1">
                  <h4 className="text-white font-semibold text-[13px] line-clamp-1 group-hover:text-yellow-400 transition-colors">
                    {movie.title}
                  </h4>
                  <p className="text-gray-400 text-[11px] mt-1">{movie.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <span className="text-white font-bold text-xs hover:text-yellow-400 cursor-pointer transition-colors">Xem thêm</span>
          </div>
        </div>

        {/* Column 3: Bình Luận Mới */}
        <div className="flex flex-col p-6 md:p-8">
          <div className="flex items-center gap-2 text-yellow-500 font-bold uppercase text-sm mb-6">
            <FaBolt size={16} />
            <span>Bình Luận Mới</span>
          </div>
          <div className="flex flex-col gap-5 flex-1">
            {recentComments.map(comment => (
              <div key={comment.id} className="flex items-start gap-4">
                <img src={comment.avatar} alt={comment.name} className="w-10 h-10 rounded-full border border-gray-600 shrink-0 object-cover" />
                <div className="flex flex-col flex-1 w-full overflow-hidden">
                  <div className="flex justify-between items-center w-full">
                    <h4 className="text-white font-bold text-[13px]">{comment.name}</h4>
                    <span className="text-gray-500 text-[10px] whitespace-nowrap ml-2">{comment.time}</span>
                  </div>
                  <p className="text-gray-300 text-[12px] mt-1 line-clamp-2 leading-relaxed">
                    {comment.comment}
                  </p>
                  <Link to="/detail" className="text-yellow-500 text-[11px] mt-1.5 hover:underline line-clamp-1">
                    » {comment.movie}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <span className="text-white font-bold text-xs hover:text-yellow-400 cursor-pointer transition-colors">Xem thêm</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SlideRanking;
