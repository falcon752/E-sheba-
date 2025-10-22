import React from "react";
import {
  Check,
  Brain,
  BriefcaseMedical,
} from "lucide-react";
import surgeonImg from "../assets/images/surgeon.jpg";
import Icon from '@mdi/react';
import { mdiVirus, mdiLungs } from '@mdi/js';

interface Card {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const cards: Card[] = [
  {
    icon: <Icon path={mdiVirus} size={1.5} />,
    title: "Covid-19 Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.",
  },
  {
    icon: <Icon path={mdiLungs} size={1.5} />,
    title: "Heart Lungs",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.",
  },
  {
    icon: <BriefcaseMedical size={40} />,
    title: "Suppliment",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.",
  },
  {
    icon: <Brain size={40} />,
    title: "Mental Health",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.",
  },
];

const Consulting: React.FC = () => {
  return (
    <div className="bg-white py-20">
      <section className="w-[80%] mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-10">
          Our Consulting Specialists
        </h2>
        <div className="grid grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group border border-gray-200 rounded-xl p-6 transition hover:bg-[#2563EB] hover:border-[#2563EB] hover:shadow-md"
            >
              <div className="flex flex-col items-start space-y-4">
                <div className="bg-[#E6F5FC] text-[#2563EB] p-5 rounded-full transition group-hover:bg-white/20 group-hover:text-white">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold transition group-hover:text-white">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed transition group-hover:text-white/80">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="w-[80%] mx-auto mt-20 flex items-start gap-10">
        <div className="w-1/2 h-[300px]">
          <img
            src={surgeonImg}
            alt="Surgeon"
            className="rounded-2xl w-full h-full object-cover"
          />
        </div>

        <div className="w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
            Why You Choose Us?
          </h2>
          <ul className="space-y-4 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-700">
                <Check className="text-[#2563EB] mt-1" size={18} />
                <span>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="text-[#2563EB] font-medium hover:underline flex items-center gap-2"
          >
            Learn More
            <span>→</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Consulting;
