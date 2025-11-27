"use client";

import { useState, useEffect, Suspense } from "react"; // <--- Added Suspense
import { useForm } from "react-hook-form";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGoogle,
  FaEnvelope,
  FaLock,
  FaUser,
  FaImage,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";

const LoginContent = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const { status } = useSession();

  useEffect(() => {
    if (status === "authenticated") {
      router.push(callbackUrl);
    }
  }, [status, router, callbackUrl]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    clearErrors,
  } = useForm();

  const toggleTab = (value) => {
    setIsLogin(value);
    clearErrors();
    reset();
  };

  const onRegister = async (data) => {
    const toastId = toast.loading("Creating Account...");
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
        name: data.name,
        email: data.email,
        password: data.password,
        photoURL: data.photoURL,
      });
      toast.success("Account Created! Please Login.", { id: toastId });
      toggleTab(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed", {
        id: toastId,
      });
    }
  };

  const onLogin = async (data) => {
    const toastId = toast.loading("Logging in...");
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.error) {
      toast.error("Invalid credentials", { id: toastId });
    } else {
      toast.success("Welcome back!", { id: toastId });
      router.refresh();
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl });
  };

  if (status === "loading" || status === "authenticated") {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <span className="loading loading-dots loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-[#0f0f0f]/90 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div className="px-8 pt-8 pb-6 text-center">
            <motion.h2
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold text-white tracking-tight"
            >
              {isLogin ? "Welcome Back" : "Create Account"}
            </motion.h2>
            <p className="text-gray-400 text-sm mt-2">
              {isLogin
                ? "Enter your credentials to access your account"
                : "Join the most exclusive event community"}
            </p>
          </div>

          <div className="px-8 mb-6">
            <div className="relative grid grid-cols-2 bg-black/40 p-1.5 rounded-xl border border-white/5">
              <motion.div
                className="absolute top-1.5 bottom-1.5 rounded-lg bg-linear-to-r from-primary to-secondary shadow-lg shadow-primary/20"
                layoutId="tab-pill"
                initial={false}
                animate={{
                  left: isLogin ? "6px" : "50%",
                  width: "calc(50% - 9px)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />

              <button
                onClick={() => toggleTab(true)}
                className={`relative z-10 py-2.5 text-sm font-bold transition-colors duration-300 ${
                  isLogin ? "text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => toggleTab(false)}
                className={`relative z-10 py-2.5 text-sm font-bold transition-colors duration-300 ${
                  !isLogin ? "text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                Register
              </button>
            </div>
          </div>

          <div className="px-8 pb-8">
            <form
              onSubmit={handleSubmit(isLogin ? onLogin : onRegister)}
              className="space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {!isLogin && (
                  <motion.div
                    key="name-field"
                    initial={{ opacity: 0, x: -20, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="relative group">
                      <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white pl-11 h-12 rounded-xl transition-all"
                        {...register("name", { required: !isLogin })}
                      />
                    </div>
                    {errors.name && (
                      <span className="text-error text-xs ml-1">
                        Name is required
                      </span>
                    )}
                  </motion.div>
                )}

                {!isLogin && (
                  <motion.div
                    key="photo-field"
                    initial={{ opacity: 0, x: -20, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 }}
                    className="overflow-hidden mt-4"
                  >
                    <div className="relative group">
                      <FaImage className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                      <input
                        type="url"
                        placeholder="Profile Image URL"
                        className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white pl-11 h-12 rounded-xl transition-all"
                        {...register("photoURL")}
                      />
                    </div>
                  </motion.div>
                )}

                <motion.div layout key="email-field">
                  <div className="relative group">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white pl-11 h-12 rounded-xl transition-all"
                      {...register("email", { required: "Email is required" })}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-error text-xs ml-1">
                      {errors.email.message}
                    </span>
                  )}
                </motion.div>

                <motion.div layout key="password-field" className="mt-4">
                  <div className="relative group">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="input w-full bg-white/5 border border-white/10 focus:border-primary text-white pl-11 pr-12 h-12 rounded-xl transition-all"
                      {...register("password", {
                        required: "Password is required",
                        minLength: { value: 6, message: "Min 6 characters" },
                        pattern: !isLogin
                          ? {
                              value: /(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/,
                              message:
                                "Must have uppercase, lowercase & symbol",
                            }
                          : undefined,
                      })}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowPassword(!showPassword);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer z-20"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  {errors.password && (
                    <span className="text-error text-xs ml-1">
                      {errors.password.message}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>

              {/*  BUTTON */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn w-full mt-6 h-12 text-black font-bold text-lg bg-linear-to-r from-primary to-secondary border-none shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] rounded-xl flex items-center justify-between px-6"
              >
                <span>{isLogin ? "Sign In" : "Create Account"}</span>
                <FaArrowRight className="text-sm opacity-80" />
              </motion.button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0f0f0f] px-2 text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            {/* GOOGLE BUTTON */}
            <button
              onClick={handleGoogleSignIn}
              className="btn btn-outline w-full h-12 gap-3 text-white border-white/10 hover:bg-white hover:text-black hover:border-white rounded-xl transition-all normal-case font-medium text-base group"
            >
              <FaGoogle className="text-red-500 group-hover:text-black transition-colors" />
              <span>Google</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const LoginPage = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <span className="loading loading-dots loading-lg text-primary"></span>
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
};

export default LoginPage;
