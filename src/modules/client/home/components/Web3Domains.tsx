"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

// Responsive button style hook
const useButtonStyle = (wide: boolean, isHovered: boolean): React.CSSProperties => {
  // Set responsive values for minWidth and fontSize
  // Default (mobile first), sm (>=640px), md (>=768px)
  // Use clamp for fontSize and CSS variable for minWidth
  return {
    height: "38px",
    minWidth: wide
      ? "min(90vw, 160px)" // Up to 160px or 90vw (for 3rd row: wide buttons)
      : "min(38vw, 74px)", // Narrow buttons shrink on mobile, 2 in a row
    borderRadius: "12px",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: isHovered ? "#A029BE" : "#FFFFFF",
    background:
      "linear-gradient(90deg, rgba(30,119,184,0.67) 0%, rgba(160,41,190,0.67) 100%)",
    boxShadow: isHovered
      ? "0px 0px 20px 1px #0057FF"
      : "0px 0px 14px -1px #0057FF",
    opacity: 1 as const,
    fontWeight: 500,
    fontSize: "clamp(12px, 4vw, 14px)",
    color: "#fff",
    transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
    padding: "0 10px",
    textAlign: "center" as const,
    whiteSpace: "nowrap" as const,
    transform: isHovered ? "translateY(-2px) scale(1.05)" : undefined,
  };
};

const Web3Domains = () => {
  const easing = [0.39, 0.575, 0.565, 1] as const;
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.08 } },
  };
  const rowVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easing } },
  };
  const domains = [
    ".eth",
    ".sol",
    ".web3",
    ".vr",
    ".chain",
    ".address",
    ".i",
    ".dodge",
    ".shib",
    ".btc",
    ".crypto",
    ".nft",
    ".x",
    ".wallet",
    ".polygon",
    ".dao",
    ".888",
    ".zil",
    ".binanceus",
    ".blockchain",
    ".bitcoin",
    ".metaverse",
    ".bit",
    ".coin",
    ".bazar",
    ".onion",
  ];

  // Responsive button component
  const DomainButton = ({
    domain,
    wide = false,
    delay = 0,
  }: {
    domain: string;
    wide?: boolean;
    delay?: number;
  }) => {
    const [isHovered, setHovered] = React.useState(false);

    // Responsive style via hook
    const style = useButtonStyle(wide, isHovered);

    return (
      <motion.button
        variants={itemVariants}
        transition={{ delay: delay / 1000 }}
        style={style}
        className={`flex items-center justify-center transition-all duration-500 ease-out responsive-button hover:animate-pulse`}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="relative z-10">{domain}</span>
      </motion.button>
    );
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
      className="relative w-screen max-w-none py-7 sm:py-10 md:py-16 overflow-hidden"
    >
      {/* Background image */}
      <Image
        src="/image/home/Web3Domains.jpg"
        alt="Web3 Domains Background"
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

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(0, 0, 0, 0.32)",
          zIndex: 1,
        }}
      />

      {/* Decorative stars (hidden on xs for clarity / less clutter) */}
      <div className="hidden xs:block absolute top-20 right-20 z-10">
        <div className="w-6 h-6 bg-white rounded-full opacity-60 animate-pulse hover:animate-spin transition-all duration-1000" />
      </div>
      <div className="hidden xs:block absolute top-32 right-32 w-2 h-2 bg-white rounded-full opacity-60 animate-bounce" />
      <div className="hidden xs:block absolute top-40 right-16 w-1 h-1 bg-cyan-300 rounded-full opacity-80 animate-ping" />
      <div className="hidden xs:block absolute bottom-32 left-20 w-2 h-2 bg-blue-300 rounded-full opacity-70 animate-pulse hover:scale-150 transition-transform duration-500" />

      {/* Extra floating points */}
      <div className="hidden xs:block absolute top-16 left-16 w-1 h-1 bg-purple-300 rounded-full opacity-50 animate-bounce delay-1000" />
      <div className="hidden xs:block absolute bottom-20 right-40 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-60 animate-pulse delay-500" />
      <div className="hidden xs:block absolute top-48 left-32 w-1 h-1 bg-yellow-300 rounded-full opacity-70 animate-ping delay-700" />

      {/* Buttons */}
      <motion.div
        className={`
          relative z-20 max-w-6xl mx-auto flex flex-col items-center justify-center
          space-y-3
          sm:space-y-5
          px-2 sm:px-0
        `}
        variants={rowVariants}
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rowVariants}
          className={`
            w-full flex flex-wrap justify-center gap-2 sm:gap-3
          `}
        >
          {domains.slice(0, 10).map((domain, i) => (
            <DomainButton key={domain} domain={domain} delay={i * 80} />
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rowVariants}
          className={`
            w-full flex flex-wrap justify-center gap-2 sm:gap-3
          `}
        >
          {domains.slice(10, 18).map((domain, i) => (
            <DomainButton key={domain} domain={domain} delay={800 + i * 80} />
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rowVariants}
          className={`
            w-full flex flex-wrap justify-center gap-2 sm:gap-3
          `}
        >
          {domains.slice(18, 22).map((domain, i) => (
            <DomainButton
              key={domain}
              domain={domain}
              wide
              delay={1600 + i * 120}
            />
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rowVariants}
          className={`
            w-full flex flex-wrap justify-center gap-2 sm:gap-3
          `}
        >
          {domains.slice(22, 26).map((domain, i) => (
            <DomainButton key={domain} domain={domain} delay={2080 + i * 80} />
          ))}
        </motion.div>
      </motion.div>
      {/* Responsive tweak for mobile gap, stack, etc */}
      <style jsx global>{`
        .responsive-button {
          width: 90px;
          height: 38px;
          padding: 0 10px;
        }
        
        @media (min-width: 640px) {
          .responsive-button {
            height: 42px;
            padding: 0 16px;
          }
        }
        
        @media (max-width: 480px) {
          .w-full.flex.flex-wrap.justify-center.gap-2\\ sm\\:gap-3 > button {
            min-width: 44vw !important;
            font-size: 13px !important;
            height: 36px !important;
          }
        }
        @media (max-width: 640px) {
          .max-w-6xl {
            max-width: calc(100vw - 10px) !important;
          }
        }
        @media (max-width: 420px) {
          .w-full.flex.flex-wrap.justify-center.gap-2\\ sm\\:gap-3 > button {
            min-width: 90vw !important;
            margin-bottom: 10px;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default Web3Domains;
