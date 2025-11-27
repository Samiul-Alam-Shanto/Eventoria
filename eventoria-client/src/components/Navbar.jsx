"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaPlus,
  FaBoxOpen,
} from "react-icons/fa";

const Navbar = () => {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/70 backdrop-blur-md border-b border-white/10 shadow-lg py-3`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* ---  LOGO --- */}
            <Link
              href="/"
              className="flex items-center gap-3 group relative z-10"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-linear-to-br from-primary/20 to-secondary/20 rounded-xl border border-white/10 group-hover:border-primary/50 transition-colors backdrop-blur-sm">
                <FaCalendarAlt className="text-xl text-primary transform group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight leading-none drop-shadow-md">
                  Event
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                    oria
                  </span>
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-medium group-hover:text-gray-200 transition-colors drop-shadow-md">
                  Luxury Events
                </span>
              </div>
            </Link>

            {/* --- DESKTOP LINKS  --- */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className="relative group py-2"
                  >
                    <span
                      className={`relative z-10 text-sm font-bold tracking-wide transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-gray-400 hover:text-white"
                      } drop-shadow-sm`}
                    >
                      {link.name}
                    </span>

                    {/*  Underline Indicator */}
                    <span
                      className={`absolute -bottom-1 left-0 h-1 bg-primary transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-1/2"
                      }`}
                    ></span>
                  </Link>
                );
              })}
            </div>

            {/* ---  RIGHT ACTIONS --- */}
            <div className="flex items-center gap-4">
              {status === "loading" ? (
                <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
              ) : session?.user ? (
                // USER DROPDOWN
                <div className="dropdown dropdown-end">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar ring-2 ring-white/10 hover:ring-primary transition-all p-0.5"
                  >
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                      <Image
                        src={
                          session.user.image ||
                          "https://i.ibb.co/tq4s22K/user-placeholder.png"
                        }
                        alt="Profile"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Dropdown Content */}
                  <ul
                    tabIndex={0}
                    className="mt-4 z-1 p-2 shadow-[0_0_50px_rgba(0,0,0,0.5)] menu menu-sm dropdown-content bg-[#0a0a0a] border border-white/10 rounded-2xl w-60 overflow-hidden"
                  >
                    <div className="px-4 py-3 bg-white/5 border-b border-white/5 mb-2">
                      <p className="font-bold text-white text-sm truncate">
                        {session.user.name}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        {session.user.email}
                      </p>
                    </div>

                    <div className="px-1 space-y-1">
                      <li>
                        <Link
                          href="/dashboard/add-event"
                          className="flex gap-3 px-3 py-2 hover:bg-primary/10 hover:text-primary rounded-lg"
                        >
                          <FaPlus /> <span>Create Event</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/dashboard/manage-events"
                          className="flex gap-3 px-3 py-2 hover:bg-primary/10 hover:text-primary rounded-lg"
                        >
                          <FaBoxOpen /> <span>My Inventory</span>
                        </Link>
                      </li>
                    </div>

                    <div className="h-px bg-white/10 my-2 mx-2"></div>

                    <div className="px-1 pb-1">
                      <li>
                        <button
                          onClick={() => signOut()}
                          className="flex gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg"
                        >
                          <FaSignOutAlt /> <span>Sign Out</span>
                        </button>
                      </li>
                    </div>
                  </ul>
                </div>
              ) : (
                <Link href="/login" className="hidden lg:block">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all"
                  >
                    Login
                  </motion.button>
                </Link>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                {isMobileMenuOpen ? (
                  <FaTimes className="text-xl" />
                ) : (
                  <FaBars className="text-xl" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-3xl font-bold tracking-tight ${
                      pathname === link.path ? "text-primary" : "text-white/50"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {!session && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-8"
                >
                  <Link
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <button className="w-full btn btn-primary h-14 rounded-2xl text-lg font-bold text-black">
                      Login / Register
                    </button>
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
