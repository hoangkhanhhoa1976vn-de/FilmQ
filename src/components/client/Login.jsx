import * as React from "react";
import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { loginTypes } from "../../types/Types";
import { AccountContext } from "../../contexts/AccountProvider";
import { AuthContext } from "../../contexts/AuthProvider";
import { FiX, FiEye, FiEyeOff } from "react-icons/fi";
import { FaDragon } from "react-icons/fa";
import logo from "../../assets/Logo.png";
import { auth, googleProvider } from "../../config/fibaseConfig";
import { signInWithPopup } from "firebase/auth";
import { ROLES } from "../../utils/Contants";
import { addDocument } from "../../services/fibaseService";
import { useNavigate } from "react-router-dom";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Login({ open, handleClose, hanleOpenRes }) {
  const [error, setError] = React.useState(loginTypes);
  const [login, setLogin] = React.useState(loginTypes);
  const [showPassword, setShowPassword] = React.useState(false);
  const accounts = React.useContext(AccountContext);
  const { handleLoginAcc } = React.useContext(AuthContext);
 const navigate = useNavigate();
  const handleInput = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const validation = () => {
    const newError = {};
    newError.email = login.email ? "" : "Vui lòng nhập email";
    newError.password = login.password ? "" : "Vui lòng nhập mật khẩu";
    setError(newError);
    return Object.values(newError).some((p) => p !== "");
  };

  const handleLogin = () => {
    if (validation()) return;
    
    // Safety check if accounts is undefined/null
    if (!accounts) {
        alert("Lỗi hệ thống: Không thể tải danh sách tài khoản");
        return;
    }

    const acc = accounts.find((p) => p.email === login.email && p.password === login.password);
    
    if (!acc) {
      alert("Tên đăng nhập hoặc mật khẩu sai");
      return;
    }
    
    handleLoginAcc(acc);
    alert("Đăng nhập thành công");
    handleClose();
  };

  // Google sign-in
    const signInWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            console.log(result);
            
            const user = result.user;
            const existingCustomer = accounts.find(customer => customer.email === user.email);
            let loggedInCustomer;
            if (!existingCustomer) {
                const newCustomer = {
                    username: user.displayName,
                    imgUrl: user.photoURL,
                    role: ROLES.USER,
                    email : user.email
                };

             const newAccount =  await addDocument('Accounts', newCustomer);
                loggedInCustomer = newAccount;
            } else {
                loggedInCustomer = existingCustomer;
            }
            handleLoginAcc(loggedInCustomer);
            handleClose();
            navigate("/");
        } catch (error) {
            alert('Đăng nhập thất bại. Vui lòng thử lại.', error);
        }
    };

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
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
      <div className="flex flex-col md:flex-row w-full min-h-[500px] shadow-2xl">
        
        {/* Left Panel - Welcome */}
        <div className="hidden md:flex flex-col w-[45%] bg-[#0b101e] items-center justify-center p-8 text-center border-r border-[#1e293b]">
          {/* Logo */}
          <div className="flex flex-col items-center justify-center mb-6 w-full max-w-[200px] mx-auto">
            <img src={logo} alt="FILMQ Logo" className="w-full h-auto object-contain drop-shadow-[0_0_15px_rgba(255,184,0,0.3)] dragon-glow" />
          </div>

          <div className="border border-yellow-500 text-yellow-500 rounded-full px-5 py-1.5 text-[11px] font-bold tracking-wider mb-6">
            PHIM HAY ĐỈNH CAO
          </div>
          
          <h2 className="text-white text-3xl font-bold leading-snug">
            Chào mừng <br /> đến với <span className="text-yellow-400">FILMQ</span>
          </h2>
        </div>

        {/* Right Panel - Form */}
        <div className="flex flex-col w-full md:w-[55%] bg-[#111526] p-8 md:p-12 relative justify-center">
          
          {/* Close Button */}
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
          >
            <FiX size={18} />
          </button>

          <h2 className="text-white text-3xl font-bold mb-2">Đăng nhập</h2>
          <p className="text-gray-400 text-sm mb-8">
            Chưa có tài khoản? <span onClick={hanleOpenRes} className="text-yellow-400 cursor-pointer hover:underline font-semibold">Đăng ký ngay</span>
          </p>

          {/* Form Inputs */}
          <div className="flex flex-col gap-5">
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.email ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors`}
              />
              {error.email && <p className="text-red-500 text-xs mt-1 ml-1">{error.email}</p>}
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Mật khẩu"
                onChange={handleInput}
                className={`w-full bg-[#111526] border ${error.password ? 'border-red-500' : 'border-gray-600'} rounded-lg px-4 py-3.5 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors pr-12`}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[14px] text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
              {error.password && <p className="text-red-500 text-xs mt-1 ml-1">{error.password}</p>}
            </div>
          </div>

          <div className="text-right mt-3">
            <span className="text-gray-400 text-xs hover:text-white cursor-pointer transition-colors">Quên mật khẩu?</span>
          </div>

          <button 
            onClick={handleLogin}
            className="w-full bg-[#ffb800] text-black font-bold py-3.5 rounded-lg mt-6 hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(255,184,0,0.3)] hover:shadow-[0_0_20px_rgba(255,184,0,0.5)]"
          >
            Đăng nhập
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mt-8">
            <div className="flex-1 h-[1px] bg-gray-700"></div>
            <span className="text-gray-400 text-[11px] uppercase tracking-wider">Hoặc</span>
            <div className="flex-1 h-[1px] bg-gray-700"></div>
          </div>

          {/* Google Login */}
          <button onClick={signInWithGoogle} className="w-full flex items-center justify-center gap-3 bg-[#1e2332] text-white py-3.5 rounded-lg mt-8 border border-gray-700 hover:bg-gray-800 transition-colors shadow-md">
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="font-semibold text-sm">Đăng nhập với Google</span>
          </button>

        </div>
      </div>
    </Dialog>
  );
}
