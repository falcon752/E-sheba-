import React from "react";
import { ArrowRight } from "lucide-react";
import doctorPatient from "../assets/images/dr-and-patient.jpg";

const FutureHealth: React.FC = () => {
  return (
    <div className="bg-white py-20 max-[545px]:py-10">
      {/* The Future of Quality Health */}
      <section className="w-[80%] mx-auto flex items-center justify-between gap-10 mb-24 max-[545px]:flex-col max-[545px]:gap-6 max-[545px]:mb-10">
        {/* Text content */}
        <div className="w-1/2 max-[545px]:w-full">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-snug max-[545px]:text-xl max-[545px]:mb-3">
            The Future <br />
            of{" "}
            <span className="text-[#2563EB]">Quality Health</span>
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed max-[545px]:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus
            feugiat lectus risus sed ullamcorper. Auctor semper fermentum
            volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed.
            Nibh est sit lobortis id semper.
          </p>
          <p className="text-gray-700 mb-4 leading-relaxed underline text-[#2563EB] max-[545px]:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus
            feugiat lectus risus sed ullamcorper. Auctor semper fermentum
            volutpat integer vel. In rhoncus elementum nunc, malesuada mi sed.
            Nibh est sit lobortis id semper.
          </p>
          <p className="text-gray-700 mb-6 leading-relaxed max-[545px]:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus
            feugiat lectus risus sed ullamcorper. sed. Nibh est sit lobortis id
            semper.
          </p>

          <a
            href="#"
            className="text-[#2563EB] font-medium hover:underline flex items-center gap-2 max-[545px]:text-sm"
          >
            Learn More
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Image */}
        <div className="w-1/2 flex justify-end max-[545px]:w-full max-[545px]:justify-center">
          <img
            src={doctorPatient}
            alt="Doctor consulting patient"
            className="rounded-xl w-[90%] object-cover max-[545px]:w-[80%]"
          />
        </div>
      </section>

      {/* Subscribe To Newsletter */}
      <section className="w-[80%] mx-auto bg-[#2563EB] rounded-2xl py-12 flex flex-col items-center text-white text-center max-[545px]:py-8">
        <h3 className="text-2xl font-semibold mb-8 max-[545px]:text-lg max-[545px]:mb-4">
          Subscribe To Our Newsletter
        </h3>

        <div className="bg-white rounded-full w-[70%] flex items-center justify-between px-4 py-2 max-[545px]:w-[90%] max-[545px]:px-2 max-[545px]:py-1">
          <input
            type="text"
            placeholder="Enter your email address"
            className="bg-transparent outline-none flex-1 text-gray-700 px-4 max-[545px]:px-2 max-[545px]:text-xs"
          />
          <button className="bg-[#2563EB] text-white p-3 rounded-full hover:bg-[#1D4ED8] transition max-[545px]:p-2">
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default FutureHealth;
