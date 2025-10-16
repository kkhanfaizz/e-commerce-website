"use client";

import Image from "next/image";
import Link from "next/link";

export default function RelatedProducts() {
  const relatedProducts = [
    {
      name: "Black Hoodie",
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1738651875568-e3fcd55a366a?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Red Sneakers",
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Blue Jeans",
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 bg-[#F9FAFB]">
      {/* Section Title */}
      <h2 className="text-3xl font-extrabold text-center text-[#1F2937] mb-10 tracking-tight">
        You May Also Like
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {relatedProducts.map((prod, i) => (
          <div
            key={i}
            className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
          >
            {/* Image */}
            <div className="relative w-full h-72 overflow-hidden">
              <Image
                src={prod.image}
                alt={prod.name}
                fill
                className="object-cover transform group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2563EB]/40 to-[#D946EF]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Info Section */}
            <div className="p-5 text-center">
              <p className="text-sm uppercase tracking-wide text-gray-500">
                {prod.category}
              </p>
              <h3 className="text-lg font-semibold text-[#1F2937] mt-1">
                {prod.name}
              </h3>

              <Link href="#">
                <button className="mt-4 relative inline-block px-6 py-2 text-sm font-medium text-white rounded-full bg-gradient-to-r from-[#2563EB] to-[#D946EF] transition-transform duration-300 hover:scale-105">
                  Add to Cart
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
