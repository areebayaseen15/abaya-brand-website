"use client";
import React from "react";
import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

const OurStorySection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#fff8f5] to-[#fceee8] py-32 px-6 md:px-12 overflow-hidden">
      {/* Decorative Background Circles & Shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#f5e0d3]/30 rounded-full blur-3xl animate-pulse-slow -z-10"></div>
      <div className="absolute -top-16 right-0 w-96 h-96 bg-[#f9d9ca]/30 rounded-full blur-3xl animate-pulse-slow -z-10"></div>
      <div className="absolute bottom-0 left-10 w-60 h-60 bg-[#f6d6c4]/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
        {/* LEFT — Image with Glow & Shadow */}
        <div className="relative group">
          <div className="overflow-hidden rounded-3xl shadow-2xl transform transition-all duration-700 group-hover:scale-105">
            <img
              src="images/story.jpg"
              alt="Elegant Abaya Model"
              className="w-full h-[500px] object-cover"
            />
          </div>
          {/* Glow overlay */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#fff1e6]/40 via-[#f9d9ca]/20 to-[#f5e0d3]/30 pointer-events-none"></div>

          {/* Decorative frame border */}
          <div className="absolute -bottom-6 -right-6 w-[90%] h-[90%] border-4 border-[#6b4f44] rounded-3xl opacity-60 -z-10"></div>
        </div>

      {/* RIGHT — Text with Brand Highlights */}
        <div className="space-y-6 text-[#4a3b35]">
          <h2
            className={`text-4xl md:text-5xl mb-4 ${dancingScript.className} tracking-wide`}
          >
            Our Story
          </h2>

          <p className="text-base md:text-lg leading-relaxed">
            At <span className="font-semibold text-[#6b4f44]">Nooré Abayas</span>, we believe that 
            <span className="text-[#6b4f44] font-semibold"> elegance </span> is not just worn — it’s felt. 
            Born from a passion to celebrate the beauty of modest fashion, our brand redefines 
            <span className="text-[#6b4f44] font-semibold"> timeless luxury </span> through thoughtful design and fine craftsmanship.
          </p>

          <p className="text-base md:text-lg leading-relaxed">
            Each abaya tells a story — of <span className="font-semibold text-[#6b4f44]">grace</span>, 
            <span className="font-semibold text-[#6b4f44]"> confidence</span>, and authenticity. From delicate embroidery 
            to handpicked fabrics, every detail speaks to the modern woman who values both tradition and sophistication.
          </p>

          <p className="italic text-[#6b4f44] text-lg animate-fadeIn">
            “Nooré is more than fashion — it’s a reflection of who you are.”
          </p>

          <a
            href="/about"
            className="inline-block mt-6 bg-[#6b4f44] text-white py-3 px-10 rounded-full font-medium tracking-wide uppercase hover:bg-[#8c6d5d] transition duration-500 shadow-lg shadow-[#6b4f44]/40 transform hover:scale-105"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};


export default OurStorySection;
