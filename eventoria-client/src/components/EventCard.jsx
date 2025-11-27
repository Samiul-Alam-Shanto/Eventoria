"use client";

import Link from "next/link";
import Image from "next/image";
import { FaMapMarkerAlt, FaTag, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const EventCard = ({ event }) => {
  const imageUrl =
    event.image ||
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop";
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(event.price);

  const dateObj = event.date ? new Date(event.date) : null;
  const month = dateObj
    ? dateObj.toLocaleString("default", { month: "short" }).toUpperCase()
    : "TBA";
  const day = dateObj ? dateObj.getDate() : "--";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative flex flex-col h-full bg-[#121212] rounded-3xl overflow-hidden border border-white/5 shadow-lg hover:shadow-[0_0_30px_rgba(var(--p)/0.15)] hover:border-primary/30 transition-all duration-500"
    >
      <div className="relative h-60 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 will-change-transform group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#121212] via-transparent to-transparent opacity-90"></div>
        <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 flex flex-col items-center min-w-[60px] shadow-lg">
          <span className="text-[10px] font-bold text-red-400 tracking-widest">
            {month}
          </span>
          <span className="text-xl font-bold text-white leading-none">
            {day}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md shadow-lg ${
              event.priority === "High"
                ? "bg-primary/20 border-primary text-primary"
                : "bg-white/10 border-white/20 text-gray-300"
            }`}
          >
            {event.category || event.priority || "Event"}
          </span>
        </div>
      </div>
      <div className="flex flex-col grow p-6 pt-2 relative z-10">
        <Link
          href={`/events/${event._id}`}
          className="block group-hover:text-primary transition-colors duration-300"
        >
          <h3 className="text-xl font-bold text-white leading-tight line-clamp-2 mb-2">
            {event.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-400 line-clamp-2 mb-6 font-light leading-relaxed">
          {event.shortDescription}
        </p>

        <div className="grow"></div>
        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">
              Start From
            </span>
            <span className="text-lg font-bold text-neutral-content/80">
              {formattedPrice}
            </span>
          </div>

          <Link href={`/events/${event._id}`}>
            <button className="group/btn relative w-12 h-12 cursor-pointer rounded-full border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden hover:border-primary/50 transition-all duration-300">
              <div className="absolute inset-0 bg-primary opacity-0 group-hover/btn:opacity-60 transition-opacity duration-300"></div>
              <FaArrowRight className="relative z-10 text-white text-sm -rotate-45 group-hover/btn:rotate-0 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
