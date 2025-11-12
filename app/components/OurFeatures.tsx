"use client";
import React from "react";
import { Fondamento } from "next/font/google";

const fondamento = Fondamento({ weight: "400", subsets: ["latin"] });

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  textPosition: "top" | "bottom";
}

const featureItems: FeatureItem[] = [
  {
    id: 1,
    title: "Reflects Beauty of Faith",
    description: "Luctus lectus magna fringilla urna. Senectus et netus et malesuada tincidunt iaculis.",
    imageUrl: "images/feature1.jpg",
    link: "#",
    textPosition: "bottom",
  },
  {
    id: 2,
    title: "Religious Women's Identity and Dignity",
    description: "Egestas sed sed risus pretium quam vulputate, vestibulum nibh semper nibh sed, habitant tristique et netus et fames.",
    imageUrl: "images/feature2.jpg",
    link: "#",
    textPosition: "top",
  },
];

const OurFeaturesSection: React.FC = () => {
  return (
    <section className="pt-2 pb-10 px-6 md:px-12 bg-[#fffaf5]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {featureItems.map((item) => (
       <div
  key={item.id}
  className="relative h-[900px] md:h-[800px]  overflow-hidden group"
>
  {/* Background Image */}
  <img
    src={item.imageUrl}
    alt={item.title}
    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
  />


            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Text */}
            <div
              className={`absolute inset-x-0 ${
                item.textPosition === "top" ? "top-16" : "bottom-16"
              } px-6 md:px-12`}
            >
              <div className="max-w-md text-white">
                <h3
                  className={`${fondamento.className} text-[37.7867px] leading-[52.9014px] font-normal mb-4`}
                >
                  {item.title}
                </h3>
                <p className="text-white mb-6">
                  {item.description}
                </p>
               <a
  href={item.link}
  className={`py-3 px-6 inline-block font-medium uppercase transition duration-300 ${
    item.id === 1
      ? "bg-[#fceee8] text-[#6b4f44] hover:bg-[#f7e5db]"
      : "bg-[#6b4f44] text-white hover:bg-[#8c6d5d]"
  }`}
>
  Shop Nooré
</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurFeaturesSection;
