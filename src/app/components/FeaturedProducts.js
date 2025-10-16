// components/FeaturedProducts.js
"use client";
import { useState } from "react";
import Image from "next/image";

const productsData = [
  
];

export default function FeaturedProducts(featuredData) {
  const [products] = useState(productsData);

  return (
    <section className="py-16 bg-gray-50">
      {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-[#2563EB] font-semibold uppercase tracking-wider">
            {featuredData.data[0].subtitle}
          </h2>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">
            {featuredData.data[0].title}
          </h3>
        </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {featuredData.data[0].items.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition group">
            <div className="relative w-full h-60">
              <Image
                src={product.image}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-[#2563EB] font-bold mt-2">{product.price}</p>
              <button className="mt-4 w-full bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white py-2 rounded-lg hover:opacity-90 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
