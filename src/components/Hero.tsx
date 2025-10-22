import React from "react";
import { motion } from "framer-motion";
import { Search, MapPin, User } from "lucide-react";
import drImg from "../assets/images/doctor.png";

const Hero: React.FC = () => {
  return (
    <div className="bg-[#E1EEFF] min-h-screen flex flex-col justify-between overflow-hidden relative max-[545px]:pt-8 max-[545px]:pb-8">
      {/* Blue background circle */}
      <motion.div
        className="absolute -bottom-80 right-[-5px] w-[800px] h-[800px] bg-[#A5CCFF] rounded-full z-0 max-[546px]:w-[600px] max-[546px]:h-[600px]"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Main content */}

      <div className="flex-1 flex flex-col justify-between relative z-30 max-[545px]:pt-4">
        <section className="flex justify-between items-start flex-1 relative w-[80%] mx-auto pt-40 max-[545px]:pt-2">
          {/* Text section */}
          <motion.div
            className="max-w-lg z-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl font-extrabold text-gray-900 leading-tight max-w-full sm:max-w-[700px] relative inline-block max-[545px]:text-3xl">
              <span className="sm:whitespace-nowrap">Find & Search Your</span>{" "}
              <span className="relative text-[#2563EB]">
                Favourite{" "}
                <svg
                  className="absolute -bottom-1 left-0 w-full h-4 max-[545px]:h-2"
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


            <motion.p
              className="text-gray-600 mt-6 text-base sm:text-lg max-w-full max-[545px]:text-sm max-[545px]:mt-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />{" "}
              Sem velit viverra amet faucibus.
            </motion.p>

            {/* Search bar */}

            <motion.div
              className="flex justify-center mt-8 max-[545px]:mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div
                className="bg-white rounded-full flex items-center shadow-md p-2 pl-6 pr-2 w-full max-w-full sm:max-w-[700px] 
                max-[415px]:p-1 max-[415px]:pl-3 max-[415px]:pr-1 max-[545px]:p-1 max-[545px]:pl-4 max-[545px]:pr-2"
              >
                <div className="flex items-center gap-2 text-gray-600 max-[415px]:gap-1">
                  <User size={18} className="max-[415px]:w-4 max-[415px]:h-4" />
                  <select className="bg-transparent outline-none text-sm text-gray-600 max-[415px]:text-[10px] max-[545px]:text-xs">
                    <option>Doctor’s Name</option>
                  </select>
                </div>
                <span className="mx-3 text-gray-300 max-[415px]:mx-1 max-[545px]:mx-2">
                  |
                </span>
                <div className="flex items-center gap-2 text-gray-600 max-[415px]:gap-1">
                  <MapPin
                    size={18}
                    className="max-[415px]:w-4 max-[415px]:h-4"
                  />
                  <select className="bg-transparent outline-none text-sm text-gray-600 max-[415px]:text-[10px] max-[545px]:text-xs">
                    <option>Location</option>
                  </select>
                </div>
                <button
                  className="bg-[#2563EB] text-white p-3 rounded-full ml-auto hover:bg-[#1D4ED8] transition
                       max-[415px]:p-2 max-[415px]:rounded-full max-[545px]:p-2"
                >
                  <Search
                    size={20}
                    className="max-[415px]:w-4 max-[415px]:h-4"
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>

        </section>
      </div>

      {/* Bottom stats section */}
      <motion.div
        className="bg-[#2563EB] w-full py-2 relative z-10 max-[1200px]:z-30 max-[545px]:py-1 max-[545px]:mt-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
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
      </motion.div>

      {/* Doctor image */}
      <motion.div
        className="absolute bottom-0 w-[38%] min-w-[350px] z-20 right-[5%] max-[1200px]:w-[60%] max-[639px]:w-[70%] max-[545px]:bottom-19"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src={drImg}
          alt="Doctor"
          className="w-full h-auto object-contain"
        />
      </motion.div>
    </div>
  );
};

export default Hero;
