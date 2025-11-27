"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FaAward,
  FaGlobeAmericas,
  FaUsers,
  FaArrowRight,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const AboutPage = () => {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const teamMembers = [
    {
      name: "Elena Vos",
      role: "Founder & CEO",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Marcus Chen",
      role: "Head of Design",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Sarah Jenkins",
      role: "Global Events Lead",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "David Kim",
      role: "Tech Lead",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
            alt="About Background"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/60 to-black"></div>
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center max-w-5xl px-4 mt-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gray-300">
            Since 2024
          </span>
          <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter leading-tight">
            We Architect <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-white to-secondary">
              Memories.
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            {`Eventoria isn't just a platform. It's a movement to bring the
            world's most astonishing experiences to the people who seek them.`}
          </p>
        </motion.div>
      </section>

      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Dynamic Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[120px] -z-10 rounded-full"></div>

            <div className="space-y-4 mt-12">
              <div className="h-64 rounded-2xl overflow-hidden relative border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1000"
                  alt="Concert"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="h-40 rounded-2xl overflow-hidden relative border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000"
                  alt="Crowd"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-40 rounded-2xl overflow-hidden relative border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000"
                  alt="Lights"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="h-64 rounded-2xl overflow-hidden relative border border-white/10 group">
                <Image
                  src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000"
                  alt="DJ"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Content & Values */}
          <motion.div
            variants={containerVars}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVars}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Curating the <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Extraordinary.
              </span>
            </motion.h2>
            <motion.p
              variants={itemVars}
              className="text-gray-400 mb-6 leading-relaxed text-lg"
            >
              {`Founded in 2024, Eventoria began with a simple question: "Why are
              event websites so boring?" We set out to build a platform that
              feels as exciting as the events themselves.`}
            </motion.p>
            <motion.p
              variants={itemVars}
              className="text-gray-400 mb-10 leading-relaxed text-lg"
            >
              Today, we connect thousands of organizers with millions of
              attendees, ensuring every ticket booked is the start of a new
              adventure.
            </motion.p>

            {/* Values Grid (Glass Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: FaAward,
                  title: "Excellence",
                  desc: "Top-tier events only.",
                },
                {
                  icon: FaGlobeAmericas,
                  title: "Global",
                  desc: "Access anywhere.",
                },
                { icon: FaUsers, title: "Community", desc: "For everyone." },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVars}
                  className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <item.icon className="text-3xl text-gray-500 group-hover:text-primary mb-3 transition-colors" />
                  <h4 className="font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-400 group-hover:text-gray-300">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---  TEAM SECTION  --- */}
      <section className="py-24 bg-[#050505] relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-neutral-content/80 font-bold tracking-widest uppercase text-xs">
              The Visionaries
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
              Meet the Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="relative h-96 w-full rounded-2xl overflow-hidden mb-4 border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button className="p-3 rounded-full bg-white text-black hover:bg-primary transition-colors">
                      <FaLinkedin />
                    </button>
                    <button className="p-3 rounded-full bg-white text-black hover:bg-primary transition-colors">
                      <FaTwitter />
                    </button>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-primary text-sm uppercase tracking-wider">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -- CTA SECTION --- */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to make history?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-lg">
            Join the team, organize an event, or simply discover your next
            obsession.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact">
              <button className="btn btn-primary rounded-full px-8 h-12 text-black font-bold">
                Contact Us
              </button>
            </Link>
            <Link href="/events">
              <button className="btn btn-ghost rounded-full px-8 h-12 border border-white/20 hover:bg-white hover:text-black">
                Explore Events <FaArrowRight className="ml-2" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
