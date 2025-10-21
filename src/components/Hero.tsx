import React from "react";
import { Search, MapPin, User } from "lucide-react";
import drImg from "../assets/images/doctor.png";

const Hero: React.FC = () => {
  return (
    <div className="bg-[#E1EEFF] min-h-[80vh] flex flex-col justify-between overflow-hidden relative">
      <div className="flex-1 flex flex-col justify-between relative z-10">
        <section className="flex justify-between items-start flex-1 relative w-[80%] mx-auto pt-20">
          <div className="max-w-lg z-10">
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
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

            <div className="bg-white rounded-full mt-8 flex items-center shadow-md p-2 pl-6 pr-2 w-[500px]">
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

          <div className="absolute right-[-30px] top-[90px] w-[38%] flex justify-end items-end relative">
            <div className="absolute top-[120px] -right-40 w-[700px] h-[700px] bg-[#A5CCFF] rounded-full z-0" />
            <img
              src={drImg}
              alt="Doctor"
              className="relative z-10 w-full h-auto object-contain scale-[1.3]"
            />
          </div>
        </section>
      </div>

      <div className="bg-[#2563EB] w-full py-2">
        <div className="w-[80%] ml-0 grid grid-cols-4 text-center text-white">
          <div>
            <h2 className="text-6xl font-extrabold">24/7</h2>
            <p className="text-lg mt-2 opacity-90">Online Support</p>
          </div>
          <div className="border-l border-white">
            <h2 className="text-6xl font-extrabold">100+</h2>
            <p className="text-lg mt-2 opacity-90">Doctors</p>
          </div>
          <div className="border-l border-white">
            <h2 className="text-6xl font-extrabold">1M+</h2>
            <p className="text-lg mt-2 opacity-90">Active Patients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
