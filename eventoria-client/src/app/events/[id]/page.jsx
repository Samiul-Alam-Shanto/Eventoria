"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTag,
  FaCheckCircle,
  FaDollarSign,
} from "react-icons/fa";

const fetchEventDetails = async (id) => {
  const { data } = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${id}`
  );
  return data;
};

const EventDetailsPage = () => {
  const { id } = useParams();
  const router = useRouter();

  const {
    data: event,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["event", id],
    queryFn: () => fetchEventDetails(id),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <span className="loading loading-bars loading-lg text-primary"></span>
      </div>
    );
  }

  if (isError || !event) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-error mb-4">Event Not Found</h2>
        <p className="text-gray-400 mb-8">
          The event you are looking for might have been removed.
        </p>
        <Link href="/events">
          <button className="btn btn-outline text-white border-white/20 hover:bg-white hover:text-black">
            <FaArrowLeft /> Back to Events
          </button>
        </Link>
      </div>
    );
  }

  const imageUrl =
    event.image ||
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-12">
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <Image
          src={imageUrl}
          alt="bg"
          fill
          className="object-cover blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="btn btn-ghost gap-2 text-gray-400 hover:text-white"
          >
            <FaArrowLeft /> Back
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] aspect-4/3 lg:aspect-auto lg:h-[600px]"
          >
            <Image
              src={imageUrl}
              alt={event.title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-full">
              <span className="text-2xl font-bold text-primary">
                ${event.price}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <div className="mb-6">
              <span
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border ${
                  event.priority === "High"
                    ? "bg-red-500/10 border-red-500 text-red-500"
                    : "bg-blue-500/10 border-blue-500 text-blue-500"
                }`}
              >
                {event.priority} Priority
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 bg-linear-to-r from-white to-gray-500 bg-clip-text text-transparent">
              {event.title}
            </h1>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg text-primary">
                  <FaCalendarAlt />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Date</p>
                  <p className="font-bold">{event.date || "TBA"}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                  <FaTag />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase">Category</p>
                  <p className="font-bold">Event</p>
                </div>
              </div>
            </div>

            <div className="prose prose-invert max-w-none mb-10">
              <h3 className="text-xl font-bold text-white mb-2">
                About this Event
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {event.fullDescription || event.shortDescription}
              </p>
            </div>
            <div className="mt-auto flex gap-4">
              <button className="btn btn-primary flex-1 h-14 text-lg font-bold text-black rounded-full shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-105 transition-transform">
                Book Ticket Now
              </button>
              <button className="btn btn-ghost border border-white/10 h-14 w-14 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                <FaCheckCircle className="text-xl" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
