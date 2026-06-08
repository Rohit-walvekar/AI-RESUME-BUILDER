import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../app/features/authSlice";
import ProfileModal from "./ProfileModal";
import Logo from "./Logo";

import { 
  User as UserIcon, 
  LogOut, 
  ChevronDown, 
  Lock, 
  UserCircle 
} from "lucide-react";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("info");
  
  const dropdownRef = useRef(null);

  const logoutUser = () => {
    navigate("/");
    dispatch(logout());
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openModal = (mode) => {
    setModalMode(mode);
    setIsModalOpen(true);
    setIsOpen(false);
  };

  return (
    <div className="shadow-sm bg-white border-b border-slate-100 sticky top-0 z-[100] font-['Poppins']">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-6 py-3 transition-all">
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <Logo className="text-[26px]" />
        </Link>

        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 p-1 pr-2.5 rounded-full border border-slate-200 hover:border-green-200 hover:bg-green-50 transition-all active:scale-95 group shadow-sm z-[102]"
          >
            <div className="size-7.5 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white shadow-sm overflow-hidden">
              {user?.image ? (
                <img src={user.image} alt="profile" className="size-full object-cover" />
              ) : (
                <UserCircle className="size-4.5" />
              )}
            </div>
            <div className="text-left max-sm:hidden">
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.1em] leading-none mb-0.5">Welcome</p>
              <p className="text-[12.5px] font-bold text-slate-700 leading-none">{user?.name?.split(" ")[0] || "User"}</p>
            </div>
            <ChevronDown className={`size-3.5 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
          </button>

          {isOpen && (
            <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden z-[110] animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-5 bg-slate-50/50 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current User</p>
                <p className="font-bold text-slate-800 break-all">{user?.name || "Guest"}</p>
                <p className="text-xs text-slate-500 break-all">{user?.email}</p>
              </div>

              <div className="p-2">
                <button 
                  onClick={() => openModal("info")}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-green-600 rounded-xl transition-all text-left"
                >
                  <UserIcon className="size-4" />
                  Edit Info
                </button>
                <button 
                  onClick={() => openModal("password")}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-green-600 rounded-xl transition-all text-left"
                >
                  <Lock className="size-4" />
                  Change Password
                </button>
              </div>

              <div className="p-2 border-t border-slate-100 bg-slate-50/30">
                <button 
                  onClick={logoutUser}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all text-left"
                >
                  <LogOut className="size-4" />
                  Logout Account
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <ProfileModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        mode={modalMode} 
      />
    </div>
  );
};

export default Navbar;
