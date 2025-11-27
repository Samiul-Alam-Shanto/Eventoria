"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const Cta = () => {
  return (
    <section className="py-24 px-4 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden bg-linear-to-br from-[#0F172A] to-[#000000] border border-white/10"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Ready to Create Magic?
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join thousands of organizers and attendees who have switched to the
            most modern event platform on the web.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link href="/login">
              <button className="btn btn-primary px-10 py-4 h-auto rounded-full text-lg font-bold text-black shadow-xl hover:scale-105 transition-transform">
                Get Started Now
              </button>
            </Link>
            <Link href="/contact">
              <button className="btn btn-ghost px-10 py-4 h-auto rounded-full text-lg text-white border border-white/20 hover:bg-white hover:text-black transition-all">
                Contact Sales
              </button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Cta;
