"use client";
import React, { useState } from "react";
import { Search, ShoppingCart, User, Heart, Menu, X } from "lucide-react";

const NAV_LINKS = ["HOME", "SHOP ABAYAS", "NEW ARRIVALS", "ABOUT US", "CONTACT"];

const BRAND_COLORS = {
  text: "#6b4f44",
  background: "#fcf8f3",
  border: "#6b4f44",
};

const LOGO_URL = "/images/logo-brand.png";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 shadow-md transition-all duration-300"
      style={{ backgroundColor: BRAND_COLORS.background }}
    >
      {/* === Top Bar === */}
      <div
        className="flex items-center justify-between px-4 sm:pl-9 sm:pr-7 py-3 border-b"
        style={{ borderColor: BRAND_COLORS.border + "20" }}
      >
        {/* Hamburger (mobile only) */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 z-50"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <X size={26} style={{ color: BRAND_COLORS.text }} />
          ) : (
            <Menu size={26} style={{ color: BRAND_COLORS.text }} />
          )}
        </button>

        {/* Logo */}
        <div className="shrink-0">
          <img
            src={LOGO_URL}
            alt="Nooré Brand Logo"
            className="h-10 sm:h-12 md:h-14 w-auto object-contain mx-auto"
          />
        </div>

        {/* Search (hidden on mobile) */}
        <div
          className="hidden lg:flex grow max-w-sm mx-4 items-center border rounded-full px-3 py-1.5"
          style={{ borderColor: BRAND_COLORS.border + "40" }}
        >
          <Search size={18} style={{ color: BRAND_COLORS.text }} />
          <input
            type="text"
            placeholder="Search for Abayas, Collections..."
            className="w-full ml-2 bg-transparent focus:outline-none text-sm placeholder-gray-500"
            style={{ color: BRAND_COLORS.text }}
          />
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Heart
            size={20}
            className="cursor-pointer hidden sm:block hover:scale-110 transition-transform"
            style={{ color: BRAND_COLORS.text }}
            aria-label="Wishlist"
          />
          <User
            size={20}
            className="cursor-pointer hover:scale-110 transition-transform"
            style={{ color: BRAND_COLORS.text }}
            aria-label="Login / Account"
          />
          <ShoppingCart
            size={20}
            className="cursor-pointer hover:scale-110 transition-transform"
            style={{ color: BRAND_COLORS.text }}
            aria-label="Add to Cart"
          />
          <Search
            size={20}
            className="cursor-pointer sm:hidden hover:scale-110 transition-transform"
            style={{ color: BRAND_COLORS.text }}
            aria-label="Search"
          />
        </div>
      </div>

      {/* === Desktop Navigation === */}
      <nav className="hidden md:flex justify-center py-3">
        <ul className="flex flex-wrap justify-center space-x-6 xl:space-x-10">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`/${link.toLowerCase().replace(/\s/g, "-")}`}
                className="relative text-sm font-medium uppercase tracking-widest transition-all duration-300 group"
                style={{ color: BRAND_COLORS.text }}
              >
                {link}
                <span
                  className="absolute bottom-[-5px] left-1/2 w-0 h-0.5 transform -translate-x-1/2 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: BRAND_COLORS.text }}
                ></span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* === Mobile Fullscreen Menu === */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-full invisible"
        }`}
        style={{
          backgroundColor: `${BRAND_COLORS.background}f2`, // slightly transparent
          backdropFilter: "blur(5px)",
        }}
      >
        <ul className="flex flex-col items-center space-y-6">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`/${link.toLowerCase().replace(/\s/g, "-")}`}
                onClick={toggleMenu}
                className="text-lg font-semibold uppercase tracking-wide transition-all hover:scale-110"
                style={{ color: BRAND_COLORS.text }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
