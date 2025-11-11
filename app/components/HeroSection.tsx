"use client";
import React, { useState, useEffect } from "react";
import { Dancing_Script } from 'next/font/google';

const dancingScript = Dancing_Script({
  weight: '700',
  subsets: ['latin'],
});


type Slide = {
  id: number;
  imageUrl: string;
  headline: string;
  subtext?: string;
  ctaText: string;
  ctaLink: string;
};

const SLIDES: Slide[] = [
  {
    id: 1,
    imageUrl: "/images/hero-slide1.png",
    headline: "Embrace Elegance with Nooré Abayas",
    subtext: "Explore our new collection of premium abayas for every occasion.",
    ctaText: "Shop Now",
    ctaLink: "/shop-abayas",
  },
  {
    id: 2,
    imageUrl: "/images/hero-slide2.png",
    headline: "New Arrivals Just Landed",
    subtext: "Refresh your wardrobe with our latest styles and designs.",
    ctaText: "View New Arrivals",
    ctaLink: "/new-arrivals",
  },
  {
    id: 3,
    imageUrl: "/images/hero-slide3.png",
    headline: "Luxury Abayas for Every Occasion",
    subtext: "Timeless designs that match your elegance.",
    ctaText: "Shop Collection",
    ctaLink: "/shop-abayas",
  },
  {
    id: 4,
    imageUrl: "/images/hero.png",
    headline: "Discover Your Perfect Style",
    subtext: "New trends and classic styles in one place.",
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
    <section className="relative w-full h-[90vh] overflow-hidden mt-30 pt-[250px] ">
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute  inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
          style={{
            backgroundImage: `url(${slide.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            
          }}
        >
          {/* Very light black overlay */}
          <div className="absolute inset-0 bg-[#333] opacity-[0.2]"></div>

          <div className="container mx-auto h-full flex items-center justify-center px-4 md:px-8 pt-8 md:pt-16">
            <div className="text-white text-center max-w-2xl">
              <h1  className={`text-3xl md:text-5xl mb-4 ${dancingScript.className}`}>
                {slide.headline}
              </h1>
              {slide.subtext && (
                <p className="mb-6 text-lg md:text-xl">{slide.subtext}</p>
              )}
              <a
                href={slide.ctaLink}
                className="inline-block bg-white text-[#6b4f44] font-medium uppercase py-3 px-6 hover:bg-[#6b4f44] hover:text-white transition"
              >
                {slide.ctaText}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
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
