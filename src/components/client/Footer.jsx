import React from 'react';
import { FaStar, FaFacebookF, FaLinkedinIn, FaApple, FaGooglePlay, FaDragon } from 'react-icons/fa';
import logo from "../../assets/Logo.png";

function Footer() {
  return (
    <footer className="w-full bg-[#070b14] px-6 py-12 border-t border-[#1e293b]">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between">
        
        {/* Left Column - Info */}
        <div className="flex flex-col flex-1">
          {/* Top Badge */}
          <div className="inline-flex">
            <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-[12px] font-bold shadow-[0_0_10px_rgba(220,38,38,0.5)]">
              <FaStar className="text-yellow-400" size={12} />
              <span>Hoàng Sa & Trường Sa là của Việt Nam!</span>
            </div>
          </div>

          {/* Logo & Socials Row */}
          <div className="flex items-center gap-8 mt-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
               <img src={logo} alt="FILMQ Logo" className="h-16 object-contain rounded drop-shadow-[0_0_15px_rgba(255,184,0,0.3)] dragon-glow" />
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-[#111526] border border-[#1e293b] flex items-center justify-center text-gray-300 hover:bg-gray-800 hover:text-white transition-colors text-xs font-bold">
                Zalo
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#111526] border border-[#1e293b] flex items-center justify-center text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#111526] border border-[#1e293b] flex items-center justify-center text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          {/* Links Row */}
          <div className="flex items-center gap-6 mt-10 flex-wrap">
            <a href="#" className="text-white font-bold text-[15px] hover:text-pink-500 transition-colors">Hỏi Đáp</a>
            <a href="#" className="text-white font-bold text-[15px] hover:text-pink-500 transition-colors">Chính sách bảo mật</a>
            <a href="#" className="text-white font-bold text-[15px] hover:text-pink-500 transition-colors">Điều khoản sử dụng</a>
            <a href="#" className="text-white font-bold text-[15px] hover:text-pink-500 transition-colors">Giới thiệu</a>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-[14px] leading-relaxed mt-6 max-w-3xl">
            FILMQ - Trang xem phim online miễn phí chất lượng cao Vietsub, thuyết minh, lồng tiếng Full HD - 4K. Kho phim mới khổng lồ gồm phim chiếu rạp, phim bộ, phim lẻ từ Việt Nam, Hàn Quốc, Trung Quốc, Thái Lan, Nhật Bản, Âu Mỹ... đa dạng thể loại.<br /><br />
            Dịp Tết Việt Nam, FILMQ trở lại với loạt phim xuân hấp dẫn, hài Tết và siêu phẩm mới nhất, mang đến trải nghiệm giải trí trọn vẹn bên gia đình.
          </p>

          {/* Copyright */}
          <div className="text-gray-500 text-[13px] mt-6">
            © 2026 FILMQ
          </div>
        </div>

        {/* Right Column - App Download */}
        <div className="w-full lg:w-[420px] shrink-0 bg-[#0c111b] rounded-2xl p-8 flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
          <h3 className="text-white font-black text-lg uppercase tracking-wide leading-tight mb-8">
            TẢI ỨNG DỤNG FILMQ TRÊN THIẾT BỊ DI ĐỘNG ĐỂ TRẢI NGHIỆM MƯỢT MÀ HƠN
          </h3>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center relative z-10">
            {/* App Store */}
            <a href="#" className="flex items-center justify-center gap-3 bg-black border border-gray-700 rounded-xl px-4 py-2 hover:border-gray-500 transition-colors flex-1">
              <FaApple size={28} className="text-white" />
              <div className="flex flex-col items-start">
                <span className="text-gray-400 text-[9px] font-semibold leading-tight">Download on the</span>
                <span className="text-white font-bold text-[15px] leading-tight mt-0.5">App Store</span>
              </div>
            </a>

            {/* Google Play */}
            <a href="#" className="flex items-center justify-center gap-3 bg-black border border-gray-700 rounded-xl px-4 py-2 hover:border-gray-500 transition-colors flex-1">
              <svg viewBox="0 0 512 512" className="w-6 h-6" fill="currentColor"><path fill="#3ddc84" d="M29.5 440c-2.8-1.5-4.5-4.2-4.5-7.5v-353c0-3.3 1.7-6 4.5-7.5l277 159-277 209z"/><path fill="#4285f4" d="M306.5 329l105 60-159 91.5-223-40.5 277-111z"/><path fill="#fbbc04" d="M411.5 389l71.5-41c10-5.8 10-15.2 0-21l-71.5-41-105 60 105 43z"/><path fill="#ea4335" d="M306.5 183L29.5 72l223-40.5 159 91.5-105 60z"/></svg>
              <div className="flex flex-col items-start">
                <span className="text-gray-400 text-[9px] font-semibold leading-tight">GET IT ON</span>
                <span className="text-white font-bold text-[15px] leading-tight mt-0.5">Google Play</span>
              </div>
            </a>
          </div>

          {/* Dragon Logo Background */}
          <div className="mt-8 relative z-0 flex justify-center text-[#1e293b]">
            <img src={logo} alt="FILMQ Logo Background" className="w-full max-w-[200px] object-contain opacity-70 mix-blend-screen drop-shadow-[0_0_30px_rgba(255,184,0,0.2)] dragon-glow" />
          </div>
          
          {/* Subtle Glow Background */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-pink-600/20 blur-[60px] pointer-events-none rounded-full" />
        </div>

      </div>
    </footer>
  );
}

export default Footer;