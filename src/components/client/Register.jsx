import * as React from "react";
import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { accountTypes } from "../../types/Types";
import { addDocument } from "../../services/fibaseService";
import { FiX, FiEye, FiEyeOff } from "react-icons/fi";
import { FaDragon } from "react-icons/fa";
import logo from "../../assets/Logo.png";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Register({ openRes, handleCloseRes, handleLoginOpen }) {
  const [account, setAccount] = React.useState(accountTypes);
  const [error, setError] = React.useState(accountTypes);
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const handleInput = (e) => {
    setAccount({ ...account, [e.target.name]: e.target.value });
  };

  const validation = () => {
    const newError = {};
    newError.username = account.username ? '' : 'Vui lòng nhập tài khoản';
    newError.email = account.email ? '' : 'Vui lòng nhập email';
    newError.password = account.password ? '' : 'Vui lòng nhập mật khẩu';
    newError.confirmpassword = account.password === account.confirmpassword ? '' : 'Mật khẩu không khớp';
    setError(newError);
    return Object.values(newError).some(p => p !== "");
  };

  const handleAdd = async () => {
    if (validation()) {
      return;
    }
    const { confirmpassword, ...newAccount } = account;
    await addDocument("Accounts", newAccount);
    alert("Đăng ký thành công!");
    handleCloseRes();
    handleLoginOpen();
  };

  return (
    <Dialog
      open={openRes}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleCloseRes}
      maxWidth="md"
      fullWidth
      PaperProps={{
        style: {
          backgroundColor: "transparent",
          boxShadow: "none",
          borderRadius: "16px",
          overflow: "hidden"
        }
      }}
    >
      <div className="flex flex-col md:flex-row w-full min-h-[550px] shadow-2xl">
        
        {/* Left Panel - Welcome */}
        <div className="hidden md:flex flex-col w-[45%] bg-[#0b101e] items-center justify-center p-8 text-center border-r border-[#1e293b]">
          {/* Logo */}
          <div className="flex flex-col items-center justify-center mb-6 w-full max-w-[200px] mx-auto">
            <img src={logo} alt="FILMQ Logo" className="w-full h-auto object-contain drop-shadow-[0_0_15px_rgba(255,184,0,0.3)] dragon-glow" />
          </div>

          <div className="border border-yellow-500 text-yellow-500 rounded-full px-5 py-1.5 text-[11px] font-bold tracking-wider mb-6">
            GIA NHẬP CỘNG ĐỒNG
          </div>
          
          <h2 className="text-white text-3xl font-bold leading-snug">
            Khám phá <br /> thế giới <span className="text-yellow-400">FILMQ</span>
          </h2>
        </div>

        {/* Right Panel - Form */}
        <div className="flex flex-col w-full md:w-[55%] bg-[#111526] p-8 md:p-12 relative justify-center">
          
          {/* Close Button */}
          <button 
            onClick={handleCloseRes}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
          >
            <FiX size={18} />
          </button>

          <h2 className="text-white text-3xl font-bold mb-2">Đăng ký</h2>
          <p className="text-gray-400 text-sm mb-6">
            Đã có tài khoản? <span onClick={handleLoginOpen} className="text-yellow-400 cursor-pointer hover:underline font-semibold">Đăng nhập tại đây</span>
          </p>

          {/* Form Inputs */}
          <div className="flex flex-col gap-4">
            <div>
              <input
                type="text"
                name="username"
                placeholder="Tên đăng nhập"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.username ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors`}
              />
              {error.username && <p className="text-red-500 text-xs mt-1 ml-1">{error.username}</p>}
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.email ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors`}
              />
              {error.email && <p className="text-red-500 text-xs mt-1 ml-1">{error.email}</p>}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Mật khẩu"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.password ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors pr-12`}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[12px] text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
              {error.password && <p className="text-red-500 text-xs mt-1 ml-1">{error.password}</p>}
            </div>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmpassword"
                placeholder="Xác nhận mật khẩu"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.confirmpassword ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors pr-12`}
              />
              <button 
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-[12px] text-gray-400 hover:text-white transition-colors"
              >
                {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
              {error.confirmpassword && <p className="text-red-500 text-xs mt-1 ml-1">{error.confirmpassword}</p>}
            </div>
          </div>

          <button 
            onClick={handleAdd}
            className="w-full bg-[#ffb800] text-black font-bold py-3.5 rounded-lg mt-8 hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(255,184,0,0.3)] hover:shadow-[0_0_20px_rgba(255,184,0,0.5)]"
          >
            Đăng ký
          </button>

        </div>
      </div>
    </Dialog>
  );
}
