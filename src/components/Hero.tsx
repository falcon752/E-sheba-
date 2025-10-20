import React from "react";
import { Search, MapPin, User } from "lucide-react";
import drImg from "../assets/images/dr.png";

const Hero: React.FC = () => {
  return (
    <div className="bg-[#E1EEFF] min-h-screen flex flex-col justify-between overflow-hidden">
      <div className="w-[80%] mx-auto flex-1 flex flex-col justify-between relative">
        <nav className="flex items-center justify-between py-6">
          <h1 className="text-2xl font-bold text-black">
            E<span className="text-[#2563EB]">-sheba</span>
          </h1>

          <ul className="flex-1 flex justify-center gap-10 text-gray-800 font-medium">
            <li className="text-[#2563EB] border-b-2 border-[#2563EB] pb-1 cursor-pointer">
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
        </nav>

        <section className="flex justify-between items-center flex-1 relative">
          <div className="max-w-lg">
            <h1 className="text-6xl font-extrabold text-gray-900 leading-tight">
              Find & Search Your <br />
              <span className="text-[#2563EB] underline underline-offset-8 decoration-4 decoration-[#2563EB]/50">
                Favourite
              </span>{" "}
              Doctor
            </h1>
            <p className="text-gray-600 mt-6 text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
              Sem velit viverra amet faucibus.
            </p>

            <div className="bg-white rounded-full mt-10 flex items-center shadow-md p-2 pl-6 pr-2 w-[550px]">
              <div className="flex items-center gap-2 text-gray-600">
                <User size={18} />
                <select className="bg-transparent outline-none text-sm text-gray-600">
                  <option>Doctor’s Name</option>
                </select>
              </div>
              <span className="mx-3 text-gray-300">|</span>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={18} />
                <select className="bg-transparent outline-none text-sm text-gray-600">
                  <option>Location</option>
                </select>
              </div>
              <button className="bg-[#2563EB] text-white p-3 rounded-full ml-auto hover:bg-[#1D4ED8] transition">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="absolute bottom-0 right-0 bg-[#CFE0FF] w-[600px] h-[600px] rounded-full -z-10"></div>
            <img
              src={drImg}
              alt="Doctor"
              className="w-[720px] object-contain relative z-10 -mb-24"
            />
          </div>
        </section>
      </div>

      <div className="bg-[#2563EB] text-white py-3 flex justify-start gap-32 pl-[10%] relative z-0">
        <div className="text-left">
          <h2 className="text-5xl font-extrabold">24/7</h2>
          <p className="text-lg mt-2 opacity-90">Online Support</p>
        </div>
        <div className="text-left">
          <h2 className="text-5xl font-extrabold">100+</h2>
          <p className="text-lg mt-2 opacity-90">Doctors</p>
        </div>
        <div className="text-left">
          <h2 className="text-5xl font-extrabold">1M+</h2>
          <p className="text-lg mt-2 opacity-90">Active Patients</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
