import { FaBell, FaEnvelope, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthProvider";

function HeaderAdmin() {
  const { isLogin, handleLogout } = useContext(AuthContext);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-[#0b101e] border-b border-[#1e293b] shadow-sm">
      {/* Left section: Welcome */}
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-semibold text-white tracking-wide">
          Admin Control Panel
        </h1>
        <span className="text-sm text-gray-400 mt-1 hidden sm:block">
          | Welcome back, {isLogin?.name || "Hoang"}!
        </span>
      </div>

      {/* Right section: Actions & Profile */}
      <div className="flex items-center gap-6 z-50">
        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-300">
          <button className="relative p-2 rounded-full hover:bg-[#1e293b] hover:text-white transition-all duration-300">
            <FaEnvelope className="text-lg" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          </button>
          
          <button className="relative p-2 rounded-full hover:bg-[#1e293b] hover:text-white transition-all duration-300">
            <FaBell className="text-lg" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          
          <button className="p-2 rounded-full hover:bg-[#1e293b] hover:text-white transition-all duration-300">
            <FaCog className="text-lg" />
          </button>
        </div>

        {/* Divider */}
        <div className="w-px h-8 bg-[#1e293b]"></div>

        {/* User Profile Dropdown */}
        <div className="relative group py-2">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">{isLogin?.name || "Hoang"}</span>
              <span className="text-xs text-blue-500 font-semibold tracking-wider uppercase">Super Admin</span>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden shadow-[0_0_10px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all duration-300">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=0f172a" 
                alt="Admin Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Dropdown Menu Box */}
          <div className="absolute top-full right-0 mt-0 w-48 bg-[#0f172a] rounded-md shadow-xl border border-[#1e293b] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="py-2">
              <button 
                onClick={handleLogout}
                className="w-full px-4 py-3 flex items-center gap-3 text-sm text-gray-300 hover:text-red-400 hover:bg-[#1e293b] transition-colors"
              >
                <FaSignOutAlt className="text-lg" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

export default HeaderAdmin;