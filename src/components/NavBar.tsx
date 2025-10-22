import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#E1EEFF] pt-4 relative">
      <div className="flex items-center justify-between w-[80%] mx-auto">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-black">
          E<span className="text-[#2563EB]">-sheba</span>
        </h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex flex-1 justify-center gap-10 text-gray-800 font-medium">
          <li className="text-[#2563EB] border-b-2 border-[#2563EB] cursor-pointer">
            Home
          </li>
          <li className="hover:text-[#2563EB] cursor-pointer">About</li>
          <li className="hover:text-[#2563EB] cursor-pointer">Application</li>
          <li className="hover:text-[#2563EB] cursor-pointer">History</li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="px-5 py-2 border border-[#2563EB] text-[#2563EB] rounded-full hover:bg-[#2563EB] hover:text-white transition">
            Log in
          </button>
          <button className="px-5 py-2 bg-[#2563EB] text-white rounded-full hover:bg-[#1D4ED8] transition">
            Sign up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#2563EB]"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-black">
            E<span className="text-[#2563EB]">-sheba</span>
          </h2>
          <button
            className="text-[#2563EB] p-2"
            onClick={() => setMenuOpen(false)}
          >
            <X size={28} />
          </button>
        </div>

        <ul className="flex flex-col items-start gap-6 mt-8 px-6 text-gray-800 font-medium">
          <li
            className="text-[#2563EB] border-b-2 border-[#2563EB] w-fit cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </li>
          <li
            className="hover:text-[#2563EB] cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            About
          </li>
          <li
            className="hover:text-[#2563EB] cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            Application
          </li>
          <li
            className="hover:text-[#2563EB] cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            History
          </li>
        </ul>

        <div className="flex flex-col gap-4 mt-10 px-6">
          <button className="px-5 py-2 border border-[#2563EB] text-[#2563EB] rounded-full hover:bg-[#2563EB] hover:text-white transition">
            Log in
          </button>
          <button className="px-5 py-2 bg-[#2563EB] text-white rounded-full hover:bg-[#1D4ED8] transition">
            Sign up
          </button>
        </div>
      </div>

      {/* Background dim when menu open */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
