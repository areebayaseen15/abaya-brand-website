"use client";
import React from "react";
import { Dancing_Script, Playfair_Display } from "next/font/google";

const dancingScript = Dancing_Script({
  weight: "700",
  subsets: ["latin"],
});

// Elegant font for category names
const playfair = Playfair_Display({
  weight: "700",
  subsets: ["latin"],
});

interface CollectionItem {
  id: number;
  title: string;
  imageUrl: string;
  link: string;
}

const collectionItems: CollectionItem[] = [
  { id: 1, title: "Abayas", imageUrl: "images/abayacollection.jpg", link: "#" },
  { id: 2, title: "Modest Wear", imageUrl: "images/modestwaer.jpg", link: "#" },
  { id: 3, title: "Hijabs", imageUrl: "images/hijabs.jpg", link: "#" },
  { id: 4, title: "Gift Boxes", imageUrl: "images/giftbox.jpg", link: "#" },
];

const OurCollectionSection: React.FC = () => {
  return (
    <section className="pt-20 pb-5 px-10 md:px-12 bg-[#fffaf5]">
      {/* Heading left-aligned */}
      <div className="max-w-7xl mx-auto mb-12">
        <h2
          className={`${dancingScript.className} text-4xl md:text-5xl text-[#6b4f44] font-bold text-left`}
        >
          Our Collection
        </h2>
      </div>

      {/* Collection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {collectionItems.map((item) => (
          <div key={item.id} className="relative group overflow-hidden shadow-lg">
            {/* Image */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
            />

            {/* Overlay with category name */}
            <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 rounded-none">
              <h3 className={`${playfair.className} text-white text-2xl font-bold mb-4`}>
                {item.title}
              </h3>

              {/* Full-width button */}
              <a
                href={item.link}
                className="absolute left-0 bottom-0 w-full bg-[#6b4f44] text-white py-3 text-center font-medium uppercase hover:bg-[#c9c7c5] hover:text-[#333] opacity-[0.7] transition duration-300"
              >
                View Collection
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurCollectionSection;
