"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type FeatureCardProps = {
  title: string;
  description: string;
  image?: string | null;
  delay?: number;
};

const FeatureCard = ({ title, description, image, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }}
      className="relative overflow-hidden flex-shrink-0 w-[160px] sm:w-[180px] md:w-[200px] h-[200px] sm:h-[220px] md:h-[247px] rounded-2xl sm:rounded-2xl border border-solid border-[#05C3FF] bg-[#0b0e18] group transition-all duration-500 hover:shadow-[0_0_30px_rgba(5,195,255,0.3)] snap-center"
    >
      {image ? (
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            quality={100}
          />
        </div>
      ) : (
        <div className="absolute inset-0 rounded-2xl" style={{ backgroundColor: "#161342" }} />
      )}

      {/* Chỉ hiển thị lớp phủ đen trong suốt nếu có ảnh */}
      {image && (
        <div className="absolute inset-0 bg-black/80 transition-colors duration-500" />
      )}

      <div className="relative z-10 h-full grid grid-rows-[auto_1fr_auto] p-3 sm:p-4">
        {/* Reduced bottom padding of title container */}
        <div className="h-[48px] sm:h-[52px] md:h-[56px] flex items-start justify-center pt-1 pb-0">
          <h3 className="text-white font-roboto font-bold text-[24px] leading-[100%] tracking-normal text-center line-clamp-2">
            {title}
          </h3>
        </div>

        {/* Reduced top padding and adjusted spacing */}
        <div className="relative overflow-hidden px-1 py-0 description-fade">
          <p className="text-white/85 text-[11px] sm:text-xs leading-4 sm:leading-5 font-medium mt-0">
            {description}
          </p>
        </div>

        <div className="flex justify-center items-end pb-1">
          <button className="inline-flex items-center justify-center w-[75px] sm:w-[85px] md:w-[97px] h-[26px] sm:h-[28px] md:h-[30px] rounded-lg sm:rounded-xl bg-gradient-to-r from-[rgba(30,119,184,0.67)] to-[rgba(160,41,190,0.67)] border border-white shadow-[0_0_14px_-1px_#0057FF] text-white text-xs sm:text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all duration-300 active:scale-95">
            View
          </button>
        </div>
      </div>
      <style jsx>{`
        .description-fade {
          -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
        }
      `}</style>
    </motion.div>
  );
};

export default FeatureCard;

