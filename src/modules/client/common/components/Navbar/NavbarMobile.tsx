"use client"

import Image from "next/image";
import Search from "./Search";
import NavLinks from "./NavLinks";
import Button from "./Button";
import Link from "next/link";
import { useState } from "react";
import { ConnectWallet } from "@/common/components/ConnectWallet";

const NavbarMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white border-b border-gray-200 w-full shadow-sm">
        {/* Top Row - Logo and Menu Button */}
        <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="cursor-pointer">
              <div className="relative" style={{ width: "110px", height: "26px" }}>
                <Image
                  src="/image/logo.png"
                  alt="Web3 Hub Logo"
                  fill
                  className="rounded object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Menu Toggle Button */}
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 flex-shrink-0 z-50"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className="relative w-6 h-6">
              <span
                className={`absolute top-1 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2 bg-white" : ""
                }`}
              />
              <span
                className={`absolute top-2.5 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute top-4 left-0 w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2 bg-white" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Search Bar - Always visible */}
        <div className="px-3 sm:px-4 pb-2.5 sm:pb-3">
          <Search />
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${
          isMenuOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 sm:w-80 bg-white shadow-2xl transition-transform duration-300 ease-in-out z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto py-6 px-4">
            {/* Navigation Links */}
            <div className="space-y-1 mb-6">
              <NavLinks />
            </div>

            {/* List Button */}
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <Button />
              <br />
              <ConnectWallet />
            </div>
          </div>

          {/* Sidebar Footer (Optional) */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-500 text-center">© 2025 Web3 Hub</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarMobile;