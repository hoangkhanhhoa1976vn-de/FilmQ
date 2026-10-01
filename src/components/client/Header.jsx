
import { FiSun, FiSearch, FiChevronDown, FiUser, FiBell, FiChevronsUp, FiCreditCard, FiPlus, FiHeart, FiClock, FiLogOut } from 'react-icons/fi';
import { FaInfinity } from 'react-icons/fa';
import logo from "../../assets/Logo.png";
import { Link, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { CategoriesContext } from '../../contexts/CategoryProvider';
import { CountriesContext } from '../../contexts/CountryProvider';
import Register from './Register';
import Login from './Login';
import { AuthContext } from '../../contexts/AuthProvider';

function Header() {
  const navigate = useNavigate();
  const categories = useContext(CategoriesContext) || [];
  const countries = useContext(CountriesContext) || [];
  const { isLogin  , handleLogout } = useContext(AuthContext);
  const [open,setOpen] = useState(false);
  const [openRes,setOpenRes] = useState(false);
  const [navSearch, setNavSearch] = useState("");

  const handleNavSearch = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(navSearch.trim())}`);
    } else {
      navigate('/phim-le');
    }
  };
  const handleLoginOpen = () => {
    setOpen(true);
    setOpenRes(false);
  }
  const hanleOpenRes = () => {
     setOpenRes(true);
     setOpen(false);
  }
  const handleClose = () => {
    setOpen(false);
  }
  const handleCloseRes = () => {
    setOpenRes(false);
  }
  return (
    <header className="bg-black/80 backdrop-blur-md fixed top-0 left-0 z-[100] text-white py-3 px-6 shadow-md w-full flex items-center justify-between border-b border-gray-800">
      
      <div className="flex items-center gap-6 z-50">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="FILMQ" className="w-12 h-12 object-contain dragon-glow" />
        </Link>
        <button className="text-gray-400 hover:text-white transition-colors mt-1">
          <FiSun size={20} />
        </button>
      </div>

      
      <div className="flex-1 max-w-md mx-6 z-50">
        <form onSubmit={handleNavSearch} className="relative flex items-center">
          <button type="submit" className="absolute left-3 text-gray-400 hover:text-white">
            <FiSearch size={18} />
          </button>
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Tìm kiếm phim, diễn viên..."
            className="w-full bg-[#2b2731] text-sm text-white placeholder-gray-400 rounded-md py-2.5 pl-10 pr-4 outline-none focus:ring-1 focus:ring-gray-500"
          />
        </form>
      </div>

    
      <nav className="flex items-center gap-6 text-[13px] font-medium text-gray-300">
        <Link to="/" className="hover:text-white transition-colors py-4">Trang Chủ</Link>
        
        
        <div className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors group relative py-4">
          <span className="group-hover:text-[#00f2fe] transition-colors">Thể loại</span>
          <FiChevronDown size={14} className="group-hover:text-[#00f2fe] transition-colors" />
          <div className="absolute top-full left-0 mt-0 w-[550px] bg-[#141824]/98 backdrop-blur-xl rounded-xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-gray-700/80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110] p-6">
            <div className="grid grid-cols-4 gap-y-3 gap-x-3">
              {categories.map((cat, idx) => (
                <Link
                  key={idx}
                  to={`/the-loai/${cat.id}`}
                  className="text-gray-300 hover:text-[#ffcc00] hover:bg-white/5 px-2.5 py-1.5 rounded-md transition-all font-medium text-sm flex items-center"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        
        <div className="flex items-center gap-1 cursor-pointer hover:text-white transition-colors group relative py-4">
          <span className="group-hover:text-[#00f2fe] transition-colors">Quốc Gia</span>
          <FiChevronDown size={14} className="group-hover:text-[#00f2fe] transition-colors" />
          <div className="absolute top-full left-0 mt-0 w-[550px] bg-[#141824]/98 backdrop-blur-xl rounded-xl shadow-[0_15px_40px_rgba(0,0,0,0.8)] border border-gray-700/80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[110] p-6">
            <div className="grid grid-cols-4 gap-y-3 gap-x-3">
              {countries.map((country, idx) => (
                <Link
                  key={idx}
                  to={`/quoc-gia/${country.id || country.name || country}`}
                  className="text-gray-300 hover:text-[#ffcc00] hover:bg-white/5 px-2.5 py-1.5 rounded-md transition-all font-medium text-sm flex items-center"
                >
                  {country.name || country}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Link to="/phim-le" className="hover:text-white transition-colors py-4">Phim Lẻ</Link>
        <Link to="/phim-bo" className="hover:text-white transition-colors py-4">Phim Bộ</Link>
        <Link to="/lich-chieu" className="hover:text-white transition-colors py-4">Lịch Chiếu</Link>
        <Link to="/chu-de" className="hover:text-white transition-colors py-4">Chủ Đề</Link>
        <Link to="/dien-vien" className="hover:text-white transition-colors py-4">Diễn Viên</Link>
      </nav>

      
      <div className="ml-6 z-50 flex items-center gap-5">
        {/* Notification Bell */}
        <button className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:text-white hover:border-gray-400 transition-all">
          <FiBell size={18} />
        </button>

        {
          isLogin ? (  <div className="relative group py-2">
          <div className="flex items-center gap-2 cursor-pointer">
            <img 
              src="https://randomuser.me/api/portraits/women/44.jpg" 
              alt="User Avatar" 
              className="w-10 h-10 rounded-full object-cover border border-gray-500"
            />
            <FiChevronDown size={14} className="text-gray-300 group-hover:text-white transition-colors" />
          </div>

          
          <div className="absolute top-full right-0 mt-0 w-[280px] bg-[#232738] rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-700/50 flex flex-col">
            
            
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[15px]">hoa</span>
                <FaInfinity className="text-[#f8c95e]" size={16} />
              </div>
              <p className="text-[13px] text-gray-400 leading-relaxed">
                Nâng cấp tài khoản <strong className="text-gray-300 font-semibold">RoX</strong> để có trải nghiệm đẳng cấp hơn.
              </p>
              <button className="w-full bg-[#f8c95e] text-black font-semibold text-sm py-2.5 rounded-md flex items-center justify-center gap-2 hover:bg-[#e6ba55] transition-colors mt-1">
                <span>Nâng cấp ngay</span>
                <FiChevronsUp size={18} />
              </button>
            </div>

            <div className="h-[1px] bg-gray-700/50 w-full" />

            
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[14px]">
                <FiCreditCard size={18} className="text-gray-300" />
                <span>Số dư</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 font-semibold text-[#f8c95e]">
                  <span>0</span>
                  <div className="w-4 h-4 rounded-full bg-[#f8c95e] text-[#232738] flex items-center justify-center text-[10px] font-bold">R</div>
                </div>
                <button className="bg-white text-black text-[12px] font-bold px-3 py-1 rounded-full flex items-center gap-1 hover:bg-gray-200 transition-colors">
                  <FiPlus size={12} strokeWidth={3} />
                  <span>Nạp</span>
                </button>
              </div>
            </div>

            <div className="h-[1px] bg-gray-700/50 w-full" />

        
            <div className="py-2 flex flex-col">
              <Link to="/favorites" className="flex items-center gap-4 px-5 py-3 text-[14px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <FiHeart size={18} />
                <span>Yêu thích</span>
              </Link>
              <Link to="/list" className="flex items-center gap-4 px-5 py-3 text-[14px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <FiPlus size={18} />
                <span>Danh sách</span>
              </Link>
              <Link to="/history" className="flex items-center gap-4 px-5 py-3 text-[14px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <FiClock size={18} />
                <span>Xem tiếp</span>
              </Link>
              <Link to="/account" className="flex items-center gap-4 px-5 py-3 text-[14px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <FiUser size={18} />
                <span>Tài khoản</span>
              </Link>
            </div>

            <div className="h-[1px] bg-gray-700/50 w-full" />

            
            <div className="py-2">
              <li onClick={handleLogout}  className="flex items-center gap-4 px-5 py-3 text-[14px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <FiLogOut size={18} />
                <span>Thoát</span>
              </li>
            </div>
            
          </div>
        </div>) : <button onClick={handleLoginOpen} className="px-4 py-2 hover:bg-amber-400 border border-amber-50 rounded-full">Dang nhap</button>
        }      
      </div>
      <Login open={open} handleClose={handleClose} hanleOpenRes={hanleOpenRes} />
      <Register openRes={openRes} handleLoginOpen={handleLoginOpen} handleCloseRes={handleCloseRes } />
    </header>
  );
}

export default Header;