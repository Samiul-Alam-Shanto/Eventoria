"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reviews = [
  {
    name: "Alex Rivers",
    role: "Concert Promoter",
    text: "The most beautiful dashboard I've ever used. Sales went up 20%.",
  },
  {
    name: "Sarah Jenkins",
    role: "Event Organizer",
    text: "Eventoria changed the game. The analytics are powerful and simple.",
  },
  {
    name: "Marcus Chen",
    role: "DJ & Artist",
    text: "Finally, a platform that looks as good as my shows. Love the dark mode.",
  },
  {
    name: "Elena Rodriguez",
    role: "Tech Lead",
    text: "The API response times are incredibly fast. Solid engineering.",
  },
  {
    name: "David Kim",
    role: "Venue Owner",
    text: "Managing inventory has never been smoother. Highly recommended.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden relative border-y border-white/5">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Trusted by <span className="text-primary">Visionaries</span>
        </h2>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <div className="absolute top-0 left-0 w-32 h-full bg-linear-to-r from-[#050505] to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-[#050505] to-transparent z-10"></div>

        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          {[...reviews, ...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="w-[350px] p-6 rounded-2xl bg-[#0f0f0f] border border-white/5 hover:border-white/20 transition-colors cursor-default whitespace-normal"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-linear-to-tr from-gray-700 to-gray-900 flex items-center justify-center font-bold text-white text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {review.name}
                  </h4>
                  <p className="text-xs text-gray-500 uppercase">
                    {review.role}
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {review.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
