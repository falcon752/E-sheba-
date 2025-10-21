import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-[#E1EEFF] pt-4">
      <div className="flex items-center justify-between w-[80%] mx-auto">
        <h1 className="text-2xl font-bold text-black">
          E<span className="text-[#2563EB]">-sheba</span>
        </h1>

        <ul className="flex-1 flex justify-center gap-10 text-gray-800 font-medium">
          <li className="text-[#2563EB] border-b-2 border-[#2563EB] cursor-pointer">
            Home
          </li>
          <li className="hover:text-[#2563EB] cursor-pointer">About</li>
          <li className="hover:text-[#2563EB] cursor-pointer">Application</li>
          <li className="hover:text-[#2563EB] cursor-pointer">History</li>
        </ul>

        <div className="flex gap-4">
          <button className="px-5 py-2 border border-[#2563EB] text-[#2563EB] rounded-full hover:bg-[#2563EB] hover:text-white transition">
            Log in
          </button>
          <button className="px-5 py-2 bg-[#2563EB] text-white rounded-full hover:bg-[#1D4ED8] transition">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
