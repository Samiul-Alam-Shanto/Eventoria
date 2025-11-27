"use client";

import Link from "next/link";
import {
  FaCalendarAlt,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="bg-black text-neutral-content relative pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <Link
              href="/"
              className="flex items-center gap-3 text-2xl font-bold tracking-tighter group"
            >
              <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <FaCalendarAlt className="text-primary text-2xl" />
              </div>
              <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                Eventoria
              </span>
            </Link>
            <p className="text-neutral-content/70 leading-relaxed max-w-sm">
              Crafting astonishing experiences. We bring the spotlight to your
              special moments with precision, luxury, and style.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              {[FaTwitter, FaInstagram, FaLinkedinIn, FaGithub].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="btn btn-sm btn-circle btn-ghost border border-white/10 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                  >
                    <Icon className="text-lg" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Newsletter  */}
          <div className="lg:col-span-3 bg-base-100/5 rounded-2xl p-6 border border-white/5 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">
              Stay Astonished
            </h3>
            <p className="text-sm text-neutral-content/60 mb-4">
              Subscribe to get the latest event updates and exclusive offers.
            </p>
            <div className="join w-full">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <HiOutlineMail className="text-gray-500 text-lg" />
                </div>
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="input input-bordered join-item w-full pl-10 bg-base-300 border-none focus:ring-2 focus:ring-primary/50 text-white"
                />
              </div>
              <button className="btn btn-primary join-item px-8">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* ---  Links Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
          {/* Column 1 */}
          <nav className="flex flex-col gap-3">
            <h6 className="footer-title text-primary opacity-100 mb-1">
              Discover
            </h6>
            <Link
              href="/events"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              All Events
            </Link>
            <Link
              href="/featured"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Featured
            </Link>
            <Link
              href="/trending"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Trending
            </Link>
          </nav>

          {/* Column 2 */}
          <nav className="flex flex-col gap-3">
            <h6 className="footer-title text-primary opacity-100 mb-1">
              Organize
            </h6>
            <Link
              href="/dashboard/add-event"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Create Event
            </Link>
            <Link
              href="/dashboard/manage-events"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Dashboard
            </Link>
            <Link
              href="/pricing"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Pricing
            </Link>
          </nav>

          {/* Column 3 */}
          <nav className="flex flex-col gap-3">
            <h6 className="footer-title text-primary opacity-100 mb-1">
              Company
            </h6>
            <Link
              href="/about"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              About Us
            </Link>
            <Link
              href="/careers"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Contact
            </Link>
          </nav>

          {/* Column 4 */}
          <nav className="flex flex-col gap-3">
            <h6 className="footer-title text-primary opacity-100 mb-1">
              Legal
            </h6>
            <Link
              href="/terms"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Terms of Use
            </Link>
            <Link
              href="/privacy"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookies"
              className="link link-hover text-neutral-content/80 hover:text-white hover:translate-x-1 transition-all"
            >
              Cookie Policy
            </Link>
          </nav>
        </div>

        {/* ---  Copyright --- */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-content/50">
          <p>
            © {new Date().getFullYear()} Eventoria Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">
              English (US)
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Support
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
