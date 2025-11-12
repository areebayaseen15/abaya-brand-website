"use client";
import React, { useState, useEffect } from "react";
import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

type Slide = {
  id: number;
  imageUrl: string;
  headline: string;
  subtext?: string;
  description?: string;
  ctaText: string;
  ctaLink: string;
};

const SLIDES: Slide[] = [
  {
    id: 1,
    imageUrl: "/images/hero-slide1.jpg",
    headline: "Embrace Elegance with Nooré Abayas",
    subtext: "Explore our new collection of premium abayas for every occasion.",
    description:
      "Crafted with luxurious fabrics and detailed embroidery, Nooré Abayas represent timeless sophistication and modern grace.",
    ctaText: "Shop Now",
    ctaLink: "/shop-abayas",
  },
  {
    id: 2,
    imageUrl: "/images/hero-slide2.png",
    headline: "New Arrivals Just Landed",
    subtext: "Refresh your wardrobe with our latest styles and designs.",
    description:
      "From casual chic to evening elegance, explore new abayas that redefine comfort and beauty.",
    ctaText: "View New Arrivals",
    ctaLink: "/new-arrivals",
  },
  {
    id: 3,
    imageUrl: "/images/hero-slide3.png",
    headline: "Luxury Abayas for Every Occasion",
    subtext: "Timeless designs that match your elegance.",
    description:
      "Step into luxury with our handcrafted abayas that blend tradition with modern trends — perfect for every moment.",
    ctaText: "Shop Collection",
    ctaLink: "/shop-abayas",
  },
  {
    id: 4,
    imageUrl: "/images/hero.png",
    headline: "Discover Your Perfect Style",
    subtext: "New trends and classic styles in one place.",
    description:
      "From minimal everyday looks to statement pieces, Nooré brings elegance to your wardrobe like never before.",
    ctaText: "Explore Now",
    ctaLink: "/new-arrivals",
  },
];

const HeroSection: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const length = SLIDES.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [length]);

  const goToSlide = (index: number) => setCurrent(index);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* ✅ Background Image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${slide.imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center 10%", // top se 10% visible
              backgroundRepeat: "no-repeat",
            }}
          ></div>

          {/* ✅ Soft Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* ✅ Text Section */}
          <div className="relative z-10 flex flex-col mt-20 items-center justify-center h-full text-center text-white px-6 animate-fadeIn">
            <h1
              className={`text-4xl md:text-6xl mb-2 font-extrabold leading-tight ${dancingScript.className}`}
            >
              {slide.headline}
            </h1>

            {slide.subtext && (
              <p className="text-lg md:text-2xl font-light mb-2 max-w-2xl leading-relaxed tracking-wide">
                {slide.subtext}
              </p>
            )}

            {slide.description && (
              <p className="text-base md:text-lg text-gray-200 mb-6 max-w-3xl leading-relaxed tracking-wide">
                {slide.description}
              </p>
            )}

            <a
              href={slide.ctaLink}
              className="inline-block bg-white text-[#6b4f44] font-semibold uppercase py-3 px-8 rounded-full hover:bg-[#6b4f44] hover:text-white transition-all duration-300"
            >
              {slide.ctaText}
            </a>
          </div>
        </div>
      ))}

      {/* ✅ Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-3 h-3 rounded-full transition ${
              idx === current
                ? "bg-[#6b4f44]"
                : "bg-white opacity-70 hover:opacity-100"
            }`}
          />
        ))}
      </div>

     
    </section>
  );
};

export default HeroSection;
