"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight, FaPlay } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/60 to-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em]">
            The Future of Events
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-8 text-white"
        >
          Crafting <br />
          <span className="bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            <TypeAnimation
              sequence={[
                "Astonishing",
                1500,
                "Unforgettable",
                1500,
                "Exclusive",
                1500,
                "Timeless",
                1500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </span>
          <br /> Moments
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Eventoria is the ultimate platform to discover, manage, and experience
          exclusive events. Secure your spot in the spotlight today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Link href="/events">
            <button className="group relative px-8 cursor-pointer py-4 bg-white text-black font-bold rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform duration-300">
              <span className="relative z-10 flex items-center gap-2">
                Explore Events{" "}
                <FaArrowRight className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </span>
            </button>
          </Link>
          <Link href="/login">
            <button className="flex items-center gap-3 px-8 py-4 text-white font-medium hover:text-primary transition-colors">
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                <FaPlay className="text-xs ml-1" />
              </div>
              <span>How it works</span>
            </button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute hidden bottom-10 left-1/2 -translate-x-1/2 md:flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-16 bg-linear-to-b from-white to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
