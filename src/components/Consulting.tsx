import React from "react";
import { motion } from "framer-motion";
import { Check, Brain, BriefcaseMedical } from "lucide-react";
import surgeonImg from "../assets/images/surgeon.jpg";
import Icon from "@mdi/react";
import { mdiVirus, mdiLungs } from "@mdi/js";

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

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Consulting: React.FC = () => {
  return (
    <div className="bg-white py-20 overflow-hidden">
      {/* Top section */}
      <section className="w-[80%] mx-auto max-[1024px]:w-[90%] max-[640px]:w-[95%]">
        <motion.h2
          className="text-3xl font-extrabold text-gray-900 mb-10 max-[768px]:text-2xl max-[480px]:text-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Our Consulting Specialists
        </motion.h2>

        <motion.div
          className="grid grid-cols-4 gap-6 max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.15 }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="group border border-gray-200 rounded-xl p-6 transition hover:bg-[#2563EB] hover:border-[#2563EB] hover:shadow-md 
                         max-[640px]:p-4"
            >
              <div className="flex flex-col items-start space-y-4">
                <div className="bg-[#E6F5FC] text-[#2563EB] p-5 rounded-full transition group-hover:bg-white/20 group-hover:text-white 
                                max-[640px]:p-3">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold transition group-hover:text-white max-[640px]:text-base">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed transition group-hover:text-white/80 max-[640px]:text-xs">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Bottom section */}
      <section className="w-[80%] mx-auto mt-20 flex items-start gap-10 
                          max-[1024px]:flex-col max-[1024px]:items-center max-[1024px]:gap-8 
                          max-[640px]:w-[90%]">
        {/* Image */}
        <motion.div
          className="w-1/2 h-[300px] max-[1024px]:w-[80%] max-[640px]:w-full max-[640px]:h-[250px]"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img
            src={surgeonImg}
            alt="Surgeon"
            className="rounded-2xl w-full h-full object-cover"
          />
        </motion.div>

        {/* Text content */}
        <motion.div
          className="w-1/2 flex flex-col justify-center max-[1024px]:w-[80%] max-[640px]:w-full"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 max-[768px]:text-2xl max-[480px]:text-xl">
            Why You Choose Us?
          </h2>
          <ul className="space-y-4 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-gray-700 max-[480px]:gap-2"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Check className="text-[#2563EB] mt-1" size={18} />
                <span className="text-sm max-[640px]:text-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </span>
              </motion.li>
            ))}
          </ul>
          <motion.a
            href="#"
            className="text-[#2563EB] font-medium hover:underline flex items-center gap-2 
                       max-[480px]:text-sm"
            whileHover={{ x: 5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            Learn More
            <span>→</span>
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
};

export default Consulting;
