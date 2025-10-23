"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

const countries = [
    { name: "United States", flag: "🇺🇸" },
    { name: "United Kingdom", flag: "🇬🇧" },
    { name: "Canada", flag: "🇨🇦" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "Vietnam", flag: "🇻🇳" },
    { name: "Japan", flag: "🇯🇵" },
    { name: "Korea", flag: "🇰🇷" },
    { name: "Germany", flag: "🇩🇪" },
    { name: "France", flag: "🇫🇷" },
    { name: "India", flag: "🇮🇳" },
];

const FormContact = () => {
    const easeOutCubic = [0.25, 0.46, 0.45, 0.94] as const;

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { when: "beforeChildren", staggerChildren: 0.08, duration: 0.6, ease: easeOutCubic },
        },
    };

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutCubic } },
    };

    const slideRight: Variants = {
        hidden: { opacity: 0, x: 20 },
        show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeOutCubic } },
    };

    const slideUpCard: Variants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutCubic } },
    };

    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(countries[0]);

    return (
        <section className="relative w-screen max-w-none min-h-screen flex flex-col overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/image/home/Web3IntroSection.png"
                    alt="Web3 Background"
                    fill
                    priority
                    sizes="100vw"
                    quality={100}
                    className="w-full h-full object-cover"
                    style={{ pointerEvents: "none", objectPosition: "center top" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
            </div>

            {/* Content */}
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.2, margin: "-40px 0px -40px 0px" }}
                variants={container}
                className="relative flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 sm:py-12 md:py-16 lg:py-20 motion-element"
            >
                {/* Heading */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.6, margin: "-30px 0px -30px 0px" }}
                    variants={fadeUp}
                    className="mx-auto mb-8 sm:mb-10 md:mb-12 w-full max-w-[700px] rounded-3xl bg-[#0B0E2E] px-4 sm:px-8 py-3 shadow-[0_0_25px_rgba(5,195,255,0.10)]"
                >
                    <p className="text-white font-semibold text-center text-base sm:text-lg mt-2 mb-2 md:text-2xl">
                        Welcome to our Contact Us page!
                    </p>
                </motion.div>

                {/* Layout */}
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.2, margin: "-40px 0px -40px 0px" }}
                    variants={container}
                    className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start"
                >
                    {/* Left: Form */}
                    <motion.div
                        variants={slideUpCard}
                        className="w-full bg-[#0B1331]/95 backdrop-blur-sm rounded-2xl shadow-[0_0_35px_rgba(5,195,255,0.12)] p-4 sm:p-6 md:p-7 lg:p-8"
                    >
                        <h2 className="text-white font-poppins font-semibold text-2xl sm:text-3xl mb-5 sm:mb-6">Contact</h2>

                        <form className="space-y-4 sm:space-y-5">
                            {/* Name */}
                            <div className="relative">
                                <IconifyIcon icon="mdi:account-outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60" width={22} height={22} />
                                <input
                                    type="text"
                                    placeholder="Name*:"
                                    required
                                    className="w-full rounded-xl border border-white bg-white/5 text-white placeholder-white/60 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#b321ca]"
                                />
                            </div>

                            {/* Email */}
                            <div className="relative">
                                <IconifyIcon icon="mdi:email-outline" className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60" width={22} height={22} />
                                <input
                                    type="email"
                                    placeholder="Email Address*:"
                                    required
                                    className="w-full rounded-xl border border-white bg-white/5 text-white placeholder-white/60 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#b321ca]"
                                />
                            </div>

                            {/* Phone */}
                            <div className="relative">
                                <IconifyIcon icon="mdi:phone" className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60" width={22} height={22} />
                                <input
                                    type="tel"
                                    placeholder="Phone Number*:"
                                    className="w-full rounded-xl border border-white bg-white/5 text-white placeholder-white/60 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#b321ca]"
                                />
                            </div>

                            {/* ✅ Custom Dropdown Country (ép hiển thị xuống dưới) */}
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setOpen(!open)}
                                    className="w-full flex items-center justify-between rounded-xl border border-white bg-white/5 text-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#b321ca]"
                                >
                                    <div className="flex items-center gap-2">
                                        <IconifyIcon icon="mdi:earth" className="text-white/70" width={22} height={22} />
                                        <span className="text-sm sm:text-base">
                                            {selected ? `${selected.flag} ${selected.name}` : "Select a country…"}
                                        </span>
                                    </div>
                                    <IconifyIcon
                                        icon={open ? "mdi:chevron-up" : "mdi:chevron-down"}
                                        className="text-white/70"
                                        width={20}
                                        height={20}
                                    />
                                </button>

                                {open && (
                                    <ul className="absolute left-0 right-0 mt-2 bg-[#0B1331]/95 border border-white/20 rounded-xl shadow-lg max-h-56 overflow-y-auto z-50">
                                        {countries.map((c) => (
                                            <li
                                                key={c.name}
                                                onClick={() => {
                                                    setSelected(c);
                                                    setOpen(false);
                                                }}
                                                className="flex items-center gap-2 px-4 py-2 text-white hover:bg-[#1a1f47] cursor-pointer text-sm sm:text-base"
                                            >
                                                <span className="text-white/70">{c.name}</span> <span className="text-white">{c.flag}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {/* Message */}
                            <div className="relative">
                                <IconifyIcon icon="mdi:message-text-outline" className="absolute left-3 top-3 text-white/60" width={22} height={22} />
                                <textarea
                                    placeholder="Details of your Enquiry / Comments*"
                                    required
                                    rows={5}
                                    className="w-full rounded-xl border border-white bg-white/5 text-white placeholder-white/60 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#b321ca] resize-none"
                                />
                            </div>

                            <p className="text-white/60 text-xs">* - Required fields</p>

                            {/* Submit */}
                            <div>
                                <button
                                    type="submit"
                                    className="inline-flex w-full sm:w-[190px] items-center justify-center rounded-full px-6 sm:px-8 py-3 font-medium text-white shadow-[0_8px_24px_rgba(200,55,171,0.35)] hover:shadow-[0_10px_28px_rgba(200,55,171,0.45)] transition-all duration-300"
                                    style={{ 
                                        background: "linear-gradient(90deg, #8110C4 0%, #115A9E 100%)"
                                    }}
                                >
                                    Submit
                                </button>
                            </div>
                        </form>
                    </motion.div>

                    {/* Right: Image */}
                    <motion.div variants={slideRight} className="w-full flex items-center justify-center">
                         <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
                            <Image
                                src="/image/contact/section-2.png"
                                alt="Contact illustration"
                                width={900}
                                height={720}
                                className="w-full h-auto select-none pointer-events-none"
                                priority
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default FormContact;
