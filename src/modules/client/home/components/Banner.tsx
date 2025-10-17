"use client";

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
    hidden: { opacity: 0.5 },
    visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section className="relative w-screen bg-[#0b0e18] overflow-hidden min-h-[500px]">
      {/* Static background (không animate, luôn hiện ngay từ đầu) */}
      <div className="absolute inset-0 bg-[#0b0e18] z-0" />
      <Image
        src="/image/home/banner-home.png"
        alt="Banner Background"
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL="/image/home/banner-home-small.jpg"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "rgba(0,0,0,0.28)",
          zIndex: 1,
        }}
      />
      {/* Effect overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 28% at 36% 33%, #c081ed33 0%, #7a44ef11 60%, transparent 100%)",
          zIndex: 2,
        }}
      />

      {/* Animate only content */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-24 py-10"
      >
        {/* Left Content */}
        <motion.div variants={fadeIn} className="w-full lg:w-3/5 flex flex-col items-center lg:items-start justify-center">
          <motion.h1
            variants={fadeInUp}
            className="mb-3 text-transparent bg-clip-text text-center lg:text-left font-work-sans font-bold"
            style={{
              backgroundImage: "url(/image/home/text-home.jpg)",
              backgroundSize: "cover",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "clamp(28px, 5vw, 56px)",
              lineHeight: "100%",
            }}
          >
            Explore leading Web3 site
            <br />
            or list your own Web3
            <br />
            Domain
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="max-w-lg text-center lg:text-left text-[#D9D9D9]"
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
            }}
          >
            Web3 is a movement that advocates for the internet’s power to be in
            the hands of the public, rather than corporations.
          </motion.p>
        </motion.div>

        {/* Right Content */}
        <motion.div variants={fadeIn} className="w-full lg:w-2/5 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: easingStandard }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/image/home/robot.png"
                alt="Web3 Robot"
                width={750}
                height={650}
                className="object-contain w-full max-w-[600px]"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Banner;
