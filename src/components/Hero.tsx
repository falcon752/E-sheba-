import React from "react";
import { Search, MapPin, User } from "lucide-react";
import drImg from "../assets/images/doctor.png";

const Hero: React.FC = () => {
  return (
    <div className="bg-[#E1EEFF] min-h-screen flex flex-col justify-between overflow-hidden relative">
      <div className="absolute -bottom-60 right-[-5px] w-[800px] h-[800px] bg-[#A5CCFF] rounded-full z-0" />

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-between relative z-30">
        <section className="flex justify-between items-start flex-1 relative w-[80%] mx-auto pt-40">
          <div className="max-w-lg z-10">
            <h1 className="text-6xl font-extrabold text-gray-900 leading-tight max-w-full sm:max-w-[700px] relative inline-block">
              <span className="sm:whitespace-nowrap">Find & Search Your</span>{" "}
              <span className="relative text-[#2563EB]">
                Favourite{" "}
                <svg
                  className="absolute -bottom-1 left-0 w-full h-4"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,15 C25,5 75,5 100,15"
                    stroke="#2563EB"
                    strokeWidth="4"
                    fill="transparent"
                  />
                </svg>
              </span>{" "}
              Doctor
            </h1>
            <p className="text-gray-600 mt-6 text-base sm:text-lg max-w-full">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />{" "}
              Sem velit viverra amet faucibus.
            </p>

            {/* Search bar */}
            {/* Search bar */}
            <div className="flex justify-center mt-8">
              <div
                className="bg-white rounded-full flex items-center shadow-md p-2 pl-6 pr-2 w-full max-w-full sm:max-w-[700px] 
                  max-[415px]:p-1 max-[415px]:pl-3 max-[415px]:pr-1"
              >
                <div className="flex items-center gap-2 text-gray-600 max-[415px]:gap-1">
                  <User size={18} className="max-[415px]:w-4 max-[415px]:h-4" />
                  <select className="bg-transparent outline-none text-sm text-gray-600 max-[415px]:text-[10px]">
                    <option>Doctor’s Name</option>
                  </select>
                </div>
                <span className="mx-3 text-gray-300 max-[415px]:mx-1">|</span>
                <div className="flex items-center gap-2 text-gray-600 max-[415px]:gap-1">
                  <MapPin
                    size={18}
                    className="max-[415px]:w-4 max-[415px]:h-4"
                  />
                  <select className="bg-transparent outline-none text-sm text-gray-600 max-[415px]:text-[10px]">
                    <option>Location</option>
                  </select>
                </div>
                <button
                  className="bg-[#2563EB] text-white p-3 rounded-full ml-auto hover:bg-[#1D4ED8] transition
                       max-[415px]:p-2 max-[415px]:rounded-full"
                >
                  <Search
                    size={20}
                    className="max-[415px]:w-4 max-[415px]:h-4"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom stats section */}
      <div className="bg-[#2563EB] w-full py-2 relative z-10 max-[1200px]:z-30">
        <div className="w-[80%] grid grid-cols-4 text-center text-white max-[1200px]:ml-[24%] max-[1200px]:w-[70%]">
          <div>
            <h2 className="text-6xl max-[1200px]:text-2xl max-[545px]:text-xl font-extrabold">
              24/7
            </h2>
            <p className="text-lg max-[1200px]:text-xs max-[545px]:text-[10px] mt-2 opacity-90">
              Online Support
            </p>
          </div>
          <div className="border-l border-white pl-2 max-[1200px]:pl-1">
            <h2 className="text-6xl max-[1200px]:text-2xl max-[545px]:text-xl font-extrabold">
              100+
            </h2>
            <p className="text-lg max-[1200px]:text-xs max-[545px]:text-[10px] mt-2 opacity-90">
              Doctors
            </p>
          </div>
          <div className="border-l border-white pl-2 max-[1200px]:pl-1">
            <h2 className="text-6xl max-[1200px]:text-2xl max-[545px]:text-xl font-extrabold">
              1M+
            </h2>
            <p className="text-lg max-[1200px]:text-xs max-[545px]:text-[10px] mt-2 opacity-90">
              Active Patients
            </p>
          </div>
        </div>
      </div>

      {/* Doctor image */}
      <div
        className="
        absolute bottom-0 w-[38%] min-w-[350px] z-20
        right-[5%]   /* shift left by 5% from right edge */
        max-[1200px]:w-[60%]
        max-[639px]:w-[70%]
      "
      >
        <img
          src={drImg}
          alt="Doctor"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default Hero;
