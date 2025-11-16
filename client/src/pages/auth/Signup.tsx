import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Github,
  Plus,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Lock,
  Globe,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { authService } from "@/api/services/auth.service";
import { motion, useAnimation } from "framer-motion";

// Logo - angle brackets with animation
const LogoIcon = () => (
  <motion.svg
    width="90"
    height="90"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    animate={{
      rotateY: [0, 360],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    <path d="M8 4 L2 12 L8 20 L10 18 L5 12 L10 6 Z" />
    <path d="M16 4 L14 6 L19 12 L14 18 L16 20 L22 12 Z" />
  </motion.svg>
);

// Enhanced Bokeh Pattern with animated circles
const BokehPattern = ({ animate = false }) => (
  <svg className="absolute inset-0 w-full h-full" width="100%" height="100%">
    <defs>
      <filter id="blur">
        <feGaussianBlur in="SourceGraphic" stdDeviation="60" />
      </filter>
      <radialGradient id="grad1">
        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#5a7a8a" stopOpacity="0.4" />
      </radialGradient>
      <radialGradient id="grad2">
        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#4a6a7a" stopOpacity="0.3" />
      </radialGradient>
    </defs>
    <motion.circle
      cx="15%"
      cy="15%"
      r="200"
      fill="url(#grad1)"
      filter="url(#blur)"
      animate={
        animate
          ? {
              cx: ["15%", "20%", "15%"],
              cy: ["15%", "20%", "15%"],
              r: [200, 220, 200],
            }
          : {}
      }
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.circle
      cx="85%"
      cy="25%"
      r="220"
      fill="url(#grad2)"
      filter="url(#blur)"
      animate={
        animate
          ? {
              cx: ["85%", "80%", "85%"],
              cy: ["25%", "30%", "25%"],
              r: [220, 200, 220],
            }
          : {}
      }
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.circle
      cx="20%"
      cy="75%"
      r="180"
      fill="#6a8a9a"
      opacity="0.5"
      filter="url(#blur)"
      animate={
        animate
          ? {
              cx: ["20%", "25%", "20%"],
              cy: ["75%", "70%", "75%"],
            }
          : {}
      }
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.circle
      cx="80%"
      cy="85%"
      r="210"
      fill="#5a7a8a"
      opacity="0.45"
      filter="url(#blur)"
      animate={
        animate
          ? {
              cx: ["80%", "75%", "80%"],
              r: [210, 190, 210],
            }
          : {}
      }
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.circle
      cx="50%"
      cy="50%"
      r="170"
      fill="#4a6a7a"
      opacity="0.4"
      filter="url(#blur)"
      animate={
        animate
          ? {
              r: [170, 190, 170],
            }
          : {}
      }
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  </svg>
);

// 4x4 grid layout with more interactive content
const tiles = [
  { type: "glass-icon", icon: Shield, label: "Secure" },
  { type: "glass-icon", icon: Zap, label: "Fast" },
  { type: "glass-icon", icon: Globe, label: "Global" },
  { type: "glass", animated: true },

  { type: "glass", animated: true },
  { type: "glass-icon", icon: Lock, label: "Private" },
  { type: "purple-text", content: ["Total Care.", "Total Different."] },
  { type: "glass-sparkle" },

  { type: "glass-sparkle" },
  { type: "purple-logo" },
  {
    type: "yellow-plus",
    content: ["Building trust", "in blockchain", "technology"],
  },
  { type: "glass", animated: true },

  { type: "glass", animated: true },
  { type: "yellow-plus", content: ["Own", "your power"] },
  { type: "glass-icon", icon: Sparkles, label: "Innovative" },
  { type: "glass", animated: true },
];

const getTileStyle = (type: string) => {
  switch (type) {
    case "purple-text":
      return "bg-gradient-to-br from-purple-500 via-purple-400 to-purple-500";
    case "purple-logo":
      return "bg-gradient-to-br from-purple-500 via-purple-400 to-purple-500";
    case "yellow-plus":
      return "bg-gradient-to-br from-yellow-300 via-yellow-200 to-yellow-300";
    case "glass-icon":
      return "bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20";
    case "glass-sparkle":
      return "bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-purple-400/30";
    default:
      return "bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10";
  }
};

const tileVariants = {
  hidden: { opacity: 0, scale: 0.5, rotateZ: -10 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotateZ: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  }),
};

const hoverVariants = {
  hover: {
    scale: 1.05,
    rotateZ: 2,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

const glassHoverVariants = {
  hover: {
    scale: 1.08,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderColor: "rgba(255, 255, 255, 0.4)",
    transition: {
      duration: 0.3,
    },
  },
};

export default function SignupStyled() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [hoveredTile, setHoveredTile] = useState<number | null>(null);

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard");
  }, [isAuthenticated, navigate]);

  const handleGithubSignup = () => authService.initiateGithubLogin();

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-black overflow-hidden">
      {/* Left panel with bokeh background and tiles */}
      <div className="hidden lg:flex lg:col-span-7 relative h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Animated Bokeh background effect */}
        <div className="absolute inset-0">
          <BokehPattern animate={true} />
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Tile grid - 4x4 with enhanced animations */}
        <div className="relative z-10 px-8 md:px-12 lg:px-16 py-8 md:py-12">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 lg:gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {tiles.map((tile, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                animate="visible"
                variants={tileVariants}
                whileHover="hover"
                onHoverStart={() => setHoveredTile(idx)}
                onHoverEnd={() => setHoveredTile(null)}
                className={`relative rounded-2xl md:rounded-3xl lg:rounded-[2rem] h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36 lg:h-40 lg:w-40 shadow-2xl cursor-pointer overflow-hidden ${getTileStyle(
                  tile.type
                )}`}
              >
                {/* Glass icon tiles */}
                {tile.type === "glass-icon" && tile.icon && (
                  <motion.div
                    className="w-full h-full flex flex-col items-center justify-center text-white relative"
                    variants={glassHoverVariants}
                  >
                    <motion.div
                      animate={
                        hoveredTile === idx
                          ? {
                              scale: [1, 1.2, 1],
                              rotate: [0, 10, -10, 0],
                            }
                          : {}
                      }
                      transition={{ duration: 0.5 }}
                    >
                      <tile.icon
                        className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 mb-2"
                        strokeWidth={1.5}
                      />
                    </motion.div>
                    <span className="text-xs sm:text-sm font-semibold">
                      {tile.label}
                    </span>
                  </motion.div>
                )}

                {/* Glass sparkle tiles */}
                {tile.type === "glass-sparkle" && (
                  <motion.div
                    className="w-full h-full flex items-center justify-center"
                    variants={glassHoverVariants}
                  >
                    <motion.div
                      animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        rotate: {
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                        },
                        scale: {
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                    >
                      <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-purple-300" />
                    </motion.div>
                  </motion.div>
                )}

                {/* Purple text tile */}
                {tile.type === "purple-text" && (
                  <motion.div
                    className="absolute inset-0 p-4 sm:p-5 md:p-6 lg:p-7 flex flex-col justify-center text-white"
                    variants={hoverVariants}
                  >
                    {tile.content?.map((t, i) => (
                      <motion.div
                        key={i}
                        className="font-bold text-sm sm:text-base md:text-lg lg:text-xl leading-tight"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        {t}
                      </motion.div>
                    ))}
                    <motion.div
                      className="mt-2 sm:mt-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                    </motion.div>
                  </motion.div>
                )}

                {/* Purple logo tile */}
                {tile.type === "purple-logo" && (
                  <motion.div
                    className="w-full h-full flex items-center justify-center text-black"
                    variants={hoverVariants}
                  >
                    <LogoIcon />
                  </motion.div>
                )}

                {/* Yellow plus tiles */}
                {tile.type === "yellow-plus" && (
                  <motion.div variants={hoverVariants}>
                    <motion.div
                      animate={
                        hoveredTile === idx ? { rotate: 90 } : { rotate: 0 }
                      }
                      transition={{ duration: 0.3 }}
                    >
                      <Plus className="absolute top-4 left-4 sm:top-5 sm:left-5 md:top-6 md:left-6 lg:top-7 lg:left-7 h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-9 lg:w-9 stroke-[2.5] text-black" />
                    </motion.div>
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 md:bottom-6 md:left-6 md:right-6 lg:bottom-7 lg:left-7 lg:right-7 text-black">
                      {tile.content?.map((t, i) => (
                        <motion.div
                          key={i}
                          className="font-bold text-xs sm:text-sm md:text-base leading-tight"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          {t}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Glass tiles with animated bokeh */}
                {tile.type === "glass" && (
                  <motion.div
                    className="w-full h-full relative overflow-hidden rounded-2xl md:rounded-3xl lg:rounded-[2rem]"
                    variants={glassHoverVariants}
                  >
                    <BokehPattern animate={tile.animated} />
                    {hoveredTile === idx && (
                      <motion.div
                        className="absolute inset-0 bg-white/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </motion.div>
                )}

                {/* Glow effect on hover */}
                {hoveredTile === idx && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl md:rounded-3xl lg:rounded-[2rem]"
                    style={{
                      boxShadow: "0 0 30px rgba(168, 85, 247, 0.6)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated border gradient */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Right panel - Sign Up form with GitHub only */}
      <div className="col-span-1 lg:col-span-5 flex items-center justify-center min-h-screen lg:h-screen px-6 sm:px-8 md:px-10 lg:px-12 py-12 lg:py-0 bg-black relative overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-bl from-purple-900/10 via-transparent to-transparent" />

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-md relative z-10"
        >
          {/* Sign Up Title */}
          <motion.div
            className="mb-8 sm:mb-10 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold text-white mb-3 leading-tight">
              Sign Up
            </h1>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            </p>
          </motion.div>

          {/* GitHub Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              onClick={handleGithubSignup}
              className="w-full rounded-full py-6 sm:py-7 bg-white hover:bg-gray-100 text-black font-semibold text-base sm:text-lg flex items-center justify-center gap-3 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 group"
              size="lg"
            >
              <Github className="h-5 w-5 sm:h-6 sm:w-6 group-hover:rotate-12 transition-transform duration-300" />
              Continue with GitHub
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>

          {/* Divider with animation */}
          <motion.div
            className="relative my-8 sm:my-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-800" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-black px-4 text-gray-500">
                Secure & Simple
              </span>
            </div>
          </motion.div>

          {/* Features list */}
          <motion.div
            className="space-y-3 sm:space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            {[
              { icon: Shield, text: "Bank-level security" },
              { icon: Zap, text: "Lightning fast setup" },
              { icon: Lock, text: "Your data, your control" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 text-gray-400"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                whileHover={{ x: 5, color: "#ffffff" }}
              >
                <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400" />
                <span className="text-xs sm:text-sm">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Already have an account */}
          <motion.div
            className="mt-10 sm:mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <p className="text-gray-500 text-xs sm:text-sm">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/auth/login")}
                className="text-white hover:text-purple-400 font-medium transition-colors duration-300 hover:underline"
              >
                Log In
              </button>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
