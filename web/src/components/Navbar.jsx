import React from "react";
import { Search, Bell, LogOut, Heart } from "lucide-react";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">Selamat Datang,</span>
          <span className="font-bold text-lg text-gray-800">
            {user?.name || "Tamu"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/favorites")}
            className="p-2 rounded-full hover:bg-gray-100 relative text-gray-600"
          >
            <Heart
              size={22}
              className={
                user?.favorites?.length ? "fill-red-500 text-red-500" : ""
              }
            />
          </button>
          <div className="relative">
            <Bell size={22} className="text-gray-600" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
            title="Logout"
          >
            <LogOut size={22} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
