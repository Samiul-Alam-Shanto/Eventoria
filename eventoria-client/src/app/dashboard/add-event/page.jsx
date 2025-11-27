"use client";

import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaImage,
  FaDollarSign,
  FaAlignLeft,
  FaLayerGroup,
  FaExclamationCircle,
  FaHeading,
} from "react-icons/fa";

const AddEventPage = () => {
  const { data: session } = useSession();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      priority: "Medium",
      category: "Music",
    },
  });

  const categories = [
    "Music",
    "Technology",
    "Art",
    "Business",
    "Sports",
    "Workshop",
    "Fashion",
  ];

  const onSubmit = async (data) => {
    const toastId = toast.loading("Publishing event...");
    try {
      const eventData = {
        ...data,
        organizer: session?.user?.email,
        price: parseFloat(data.price),
      };

      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/events`, eventData);

      toast.success("Event Published Successfully!", { id: toastId });
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Failed to publish event.", { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-black py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs">
            Organizer Dashboard
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Create New Event
          </h1>
          <p className="text-gray-400 mt-2">
            Curate an astonishing experience for your attendees.
          </p>
        </div>
        <div className="card bg-[#0a0a0a] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
          <div className="card-body p-8 sm:p-12">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="md:col-span-2 space-y-6">
                <div className="form-control">
                  <label className="label pb-2">
                    <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                      <FaHeading className="text-primary" /> Event Title
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Neon City Concert 2024"
                    className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-14 rounded-xl text-lg px-6 placeholder-gray-600 transition-all"
                    {...register("title", { required: "Title is required" })}
                  />
                  {errors.title && (
                    <span className="text-error text-xs mt-1">
                      {errors.title.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaLayerGroup className="text-primary" /> Category
                  </span>
                </label>
                <select
                  className="select w-full bg-white/5 border border-white/10 focus:border-primary text-white h-12 rounded-xl text-base px-6 transition-all"
                  {...register("category", {
                    required: "Category is required",
                  })}
                >
                  {categories.map((cat) => (
                    <option
                      key={cat}
                      value={cat}
                      className="bg-black text-white"
                    >
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaCalendarAlt className="text-primary" /> Date
                  </span>
                </label>
                <input
                  type="date"
                  className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-12 rounded-xl px-6 transition-all scheme-dark"
                  {...register("date", { required: "Date is required" })}
                />
              </div>

              <div className="form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaDollarSign className="text-primary" /> Price
                  </span>
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-12 rounded-xl px-6 transition-all"
                  {...register("price", {
                    required: "Price is required",
                    min: 0,
                  })}
                />
              </div>

              <div className="form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaExclamationCircle className="text-primary" /> Priority
                  </span>
                </label>
                <select
                  className="select w-full bg-white/5 border border-white/10 focus:border-primary text-white h-12 rounded-xl text-base px-6 transition-all"
                  {...register("priority")}
                >
                  <option value="Low" className="bg-black">
                    Low
                  </option>
                  <option value="Medium" className="bg-black">
                    Medium
                  </option>
                  <option value="High" className="bg-black">
                    High (Featured)
                  </option>
                </select>
              </div>

              <div className="md:col-span-2 form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaImage className="text-primary" /> Cover Image URL
                  </span>
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-12 rounded-xl px-6 transition-all"
                  {...register("image")}
                />
                <label className="label">
                  <span className="label-text-alt text-gray-500">
                    Supported: Unsplash, ImgBB, etc.
                  </span>
                </label>
              </div>

              <div className="md:col-span-2 form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaAlignLeft className="text-primary" /> Short Summary
                  </span>
                </label>
                <textarea
                  className="textarea w-full bg-white/5 border border-white/10 focus:border-primary text-white h-24 rounded-xl px-6 py-4 text-base leading-relaxed transition-all"
                  placeholder="Brief teaser (max 100 chars)..."
                  {...register("shortDescription", {
                    required: "Required",
                    maxLength: 100,
                  })}
                ></textarea>
                {errors.shortDescription && (
                  <span className="text-error text-xs mt-1">
                    Max 100 characters
                  </span>
                )}
              </div>

              <div className="md:col-span-2 form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaAlignLeft className="text-primary" /> Full Details
                  </span>
                </label>
                <textarea
                  className="textarea w-full bg-white/5 border border-white/10 focus:border-primary text-white h-48 rounded-xl px-6 py-4 text-base leading-relaxed transition-all"
                  placeholder="Comprehensive event details, agenda, and requirements..."
                  {...register("fullDescription", { required: "Required" })}
                ></textarea>
              </div>

              <div className="md:col-span-2 mt-4">
                <button
                  disabled={isSubmitting}
                  className="btn w-full h-16 bg-linear-to-r from-primary to-secondary text-black font-bold text-xl rounded-xl border-none shadow-[0_0_30px_rgba(56,189,248,0.3)] hover:shadow-[0_0_50px_rgba(56,189,248,0.5)] hover:scale-[1.01] transition-all"
                >
                  {isSubmitting ? (
                    <span className="loading loading-dots loading-md"></span>
                  ) : (
                    "Publish Event"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AddEventPage;
