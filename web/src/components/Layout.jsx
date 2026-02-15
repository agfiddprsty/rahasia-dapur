import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#F9F9F9] flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative">
        <Navbar />
        <main className="pb-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
