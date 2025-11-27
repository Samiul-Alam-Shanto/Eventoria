"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaUser,
  FaCommentAlt,
} from "react-icons/fa";

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Message sent! We'll get back to you soon.");
    reset();
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Headquarters",
      details: ["123 Innovation Drive", "Tech City, TC 90210"],
      color: "text-neutral-content/80",
      bg: "bg-primary/10",
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      details: ["support@eventoria.com", "partners@eventoria.com"],
      color: "text-neutral-content/80",
      bg: "bg-secondary/10",
    },
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "Mon-Fri: 8am - 5pm"],
      color: "text-neutral-content/80",
      bg: "bg-accent/10",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-xs"
          >
            Support & Inquiries
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mt-2 mb-4"
          >
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
              Touch
            </span>
          </motion.h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Whether you have a question about an event or want to partner with
            us, we are here to create magic together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* --- Contact Info --- */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="group flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-default"
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${info.bg} flex items-center justify-center ${info.color} text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300`}
                >
                  <info.icon />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                    {info.title}
                  </h3>
                  {info.details.map((line, i) => (
                    <p key={i} className="text-gray-400 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* --- Form --- */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#0f0f0f]/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6 relative z-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                  <label className="label pb-2">
                    <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                      <FaUser className="text-primary" /> Name
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-14 rounded-xl px-4 transition-all"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <span className="text-error text-xs mt-1">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className="form-control">
                  <label className="label pb-2">
                    <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                      <FaEnvelope className="text-primary" /> Email
                    </span>
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white h-14 rounded-xl px-4 transition-all"
                    {...register("email", { required: "Email is required" })}
                  />
                  {errors.email && (
                    <span className="text-error text-xs mt-1">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-control">
                <label className="label pb-2">
                  <span className="label-text text-gray-300 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <FaCommentAlt className="text-primary" /> Message
                  </span>
                </label>
                <textarea
                  className="textarea w-full bg-white/5 border border-white/10 focus:border-primary text-white h-40 rounded-xl px-4 py-4 text-base leading-relaxed transition-all resize-none"
                  placeholder="How can we help you?"
                  {...register("message", { required: "Message is required" })}
                ></textarea>
                {errors.message && (
                  <span className="text-error text-xs mt-1">
                    {errors.message.message}
                  </span>
                )}
              </div>
              <button
                disabled={isSubmitting}
                className="btn w-full h-14 bg-linear-to-r from-primary to-secondary text-black font-bold text-lg rounded-xl border-none shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_40px_rgba(56,189,248,0.5)] hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
