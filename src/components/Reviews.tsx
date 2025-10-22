import React from 'react';
import { Star } from 'lucide-react';
import member1 from '../assets/images/member1.png'; 
import member2 from '../assets/images/member2.png';
import member3 from '../assets/images/member3.png';
import member4 from '../assets/images/member4.png';
import member5 from '../assets/images/member5.png';
import member6 from '../assets/images/member6.png';

const memberAvatars = [
  { id: 1, src: member1, alt: "Member 1" },
  { id: 2, src: member2, alt: "Member 2" },
  { id: 3, src: member3, alt: "Member 3" },
  { id: 4, src: member4, alt: "Member 4" },
  { id: 5, src: member5, alt: "Member 5" },
  { id: 6, src: member6, alt: "Member 6" },
];

const FullStar: React.FC = () => (
  <Star
    className="w-5 h-5 fill-yellow-500 text-yellow-500"
    aria-hidden="true"
    strokeWidth={0}
  />
);

const Reviews: React.FC = () => {
  return (
    <section className="bg-[#E1EEFF] py-16 max-[545px]:py-10">
      <div className="w-[80%] mx-auto flex flex-col lg:flex-row gap-12 items-start max-[545px]:gap-6">
        <div className="lg:w-1/2 pr-8 max-[545px]:pr-0">
          <h1 className="text-4xl sm:text-5xl leading-tight mb-4 text-gray-900 font-bold max-[545px]:text-xl">
            What <span className="text-blue-600">Our Member's</span> Saying About Us
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed max-[545px]:text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
          </p>

          <div className="flex items-center space-x-4 max-[545px]:space-x-2">
            <div className="flex -space-x-2 overflow-hidden">
              {memberAvatars.map((member) => (
                <img
                  key={member.id}
                  className="inline-block h-10 w-10 max-[545px]:h-6 max-[545px]:w-6 rounded-full ring-2 ring-white object-cover"
                  src={member.src}
                  alt={member.alt}
                />
              ))}
            </div>
            <p className="text-lg text-gray-900 max-[545px]:text-xs">
              100+ Reviews
            </p>
          </div>
        </div>

        <div className="lg:w-1/2 p-8 bg-white rounded-xl border border-gray-300 max-[545px]:p-4">
          <div className="flex justify-between items-center mb-4 max-[545px]:mb-2">
            <div className="flex items-center">
              <img
                src={member1}
                alt="Jane Cooper"
                className="w-12 h-12 max-[545px]:w-8 max-[545px]:h-8 rounded-full object-cover mr-3"
              />
              <div>
                <p className="text-gray-900 max-[545px]:text-sm">Jane Cooper</p>
                <p className="text-sm text-gray-500 max-[545px]:text-[10px]">12/4/17</p>
              </div>
            </div>
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <FullStar key={i} />
              ))}
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed max-[545px]:text-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
