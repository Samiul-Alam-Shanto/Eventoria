"use client";

import { motion } from "framer-motion";
import {
  FaRocket,
  FaShieldAlt,
  FaMagic,
  FaMobileAlt,
  FaGlobe,
} from "react-icons/fa";

const Features = () => {
  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-20 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-primary font-bold tracking-widest uppercase text-xs"
          >
            Capabilities
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-white"
          >
            Everything you need to{" "}
            <span className="text-gray-500">run the show.</span>
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="md:col-span-2 p-8 rounded-3xl bg-[#0f0f0f] border border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden min-h-[300px]"
          >
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <FaGlobe className="text-9xl text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 text-primary text-xl">
                <FaRocket />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Global Scale
              </h3>
              <p className="text-gray-400">
                Optimized performance ensures your events load instantly for
                everyone, anywhere in the world. Built on the Edge.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:row-span-2 p-8 rounded-3xl bg-[#0f0f0f] border border-white/5 hover:border-secondary/20 transition-all group relative overflow-hidden"
          >
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-[80px]"></div>
            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 text-secondary text-xl">
              <FaMobileAlt />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Mobile First</h3>
            <p className="text-gray-400 mb-8">
              Manage your entire inventory from your phone. Our dashboard is
              fully responsive and touch-optimized.
            </p>
            <div className="w-full h-40 bg-white/5 rounded-xl border border-white/5"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-[#0f0f0f] border border-white/5 hover:border-accent/20 transition-all"
          >
            <FaShieldAlt className="text-3xl text-gray-500 mb-6 group-hover:text-white transition-colors" />
            <h3 className="text-xl font-bold text-white mb-2">
              Bank-Grade Security
            </h3>
            <p className="text-gray-400 text-sm">
              Auth v5 protection and encrypted data storage.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-3xl bg-[#0f0f0f] border border-white/5 hover:border-primary/20 transition-all"
          >
            <FaMagic className="text-3xl text-primary mb-6" />
            <h3 className="text-xl font-bold text-white mb-2">
              Glassmorphic UI
            </h3>
            <p className="text-gray-400 text-sm">
              Astonishing visuals that keep your attendees engaged.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
