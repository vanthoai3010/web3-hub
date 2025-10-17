"use client"

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const Banner = () => {
  const easingStandard = [0.39, 0.575, 0.565, 1] as const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.12 },
    },
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easingStandard } },
  };

  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative w-screen max-w-none flex flex-col lg:flex-row items-center justify-between min-h-[400px] sm:min-h-[500px] lg:min-h-[582px] px-4 sm:px-6 md:px-12 lg:px-24 py-6 sm:py-8 lg:py-10 overflow-hidden"
      style={{
        background: "none",
      }}
    >
      {/* Background image absolutely covered */}
      <Image
        src="/image/home/banner-home.png"
        alt="Banner Background"
        fill
        sizes="100vw"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
        }}
        className="w-full h-full"
        quality={100}
        priority
      />
      {/* Subtle dark overlay over background image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "rgba(0, 0, 0, 0.28)",
          zIndex: 1,
        }}
      />
      {/* Effect overlay on background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 28% at 36% 33%, #c081ed33 0%, #7a44ef11 60%, transparent 100%)",
          zIndex: 2,
        }}
      />
      {/* Responsive grid layout */}
      <div className="relative w-full flex flex-col lg:flex-row z-10 gap-6 lg:gap-0">
        {/* Left Content - Responsive width */}
        <motion.div
          variants={fadeIn}
          className="w-full lg:w-3/5 flex flex-col items-center lg:items-start justify-center mt-4 sm:mt-6 lg:mt-0 max-w-full lg:max-w-none"
        >
          <motion.h1
            variants={fadeInUp}
            className="mb-3 text-transparent bg-clip-text text-center lg:text-left font-work-sans font-bold"
            style={{
              backgroundImage: "url(/image/home/text-home.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 1px rgba(255,255,255,0.25)",
              fontSize: "clamp(28px, 5vw, 56px)", // Responsive font size
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            <span className="inline-block">Explore leading Web3 site</span>
            <br />
            <span className="inline-block">or list your own Web3</span>
            <br />
            <span className="inline-block">Domain</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mb-6 sm:mb-7 max-w-lg text-center lg:text-left"
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "16px",
              lineHeight: "100%",
              letterSpacing: "0%",
              color: "#D9D9D9",
            }}
          >
            Web3 is a movement that advocates for the internet’s power to be in
            the hands of the public, rather than corporations.
          </motion.p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="text-sm sm:text-base font-semibold rounded-[16px] shadow-lg transition-all duration-200 w-full sm:w-[190px] h-[48px]"
              style={{
                background: "linear-gradient(93.3deg, #DE631F 4.17%, rgba(183, 32, 150, 0.69) 100%)",
                opacity: 1,
                boxShadow: "0 2px 14px 0 #f8577572",
              }}
            >
              <span
                style={{
                  fontFamily: "Roboto, sans-serif",
                  fontWeight: 700,
                  fontStyle: "bold",
                  fontSize: "16px",
                  lineHeight: "208%",
                  letterSpacing: "0%",
                  textAlign: "center" as const,
                  verticalAlign: "middle",
                  color: "#E9E9E9",
                  display: "inline-block",
                  width: "100%",
                }}
              >
                List A Web3 Website
              </span>
            </motion.button>
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="text-[#cdd3fa] text-sm sm:text-base font-semibold transition-all duration-200 w-full sm:w-[190px] h-[48px]"
              style={{
                opacity: 1,
                borderRadius: 12,
                borderWidth: 1,
                borderStyle: "solid",
                borderColor: "#FFFFFF",
                background: "linear-gradient(90deg, rgba(30, 119, 184, 0.67) 0%, rgba(160, 41, 190, 0.67) 100%)",
                boxShadow: "0px 0px 14px -1px #0057FF",
              }}
            >
              Find A Web3 Website
            </motion.button>
          </div>
        </motion.div>
        {/* Right Content - Responsive width */}
        <motion.div
          variants={fadeIn}
          className="w-full lg:w-2/5 flex items-center justify-center relative min-h-[250px] sm:min-h-[300px] md:min-h-[400px] lg:min-h-[500px]"
        >
          <motion.div
            className="relative w-full h-full flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.39, 0.575, 0.565, 1] }}
          >
            {/* Robot Illustration (responsive) */}
            <motion.div
              aria-hidden
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-auto"
            >
              <Image
                src="/image/home/robot.png"
                alt="Web3 Robot"
                width={750}
                height={650}
                className="object-contain w-full h-auto max-w-[400px] sm:max-w-[600px] md:max-w-[750px] lg:max-w-[900px] max-h-[350px] sm:max-h-[450px] md:max-h-[600px] lg:max-h-[750px] scale-105 sm:scale-110 lg:scale-125"
                style={{
                  transform: "translateX(0%)",
                }}
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {/* Extra: BG star/space noise if want more effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 70% 50%, #beaffc22 10%, transparent 90%)",
          mixBlendMode: "screen",
        }}
      />
    </motion.div>
  );
};

export default Banner;
