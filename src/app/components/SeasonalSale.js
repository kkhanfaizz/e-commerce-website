"use client";
import Image from "next/image";

const limitedProducts = [
  
];

export default function SeasonalSale() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
      {/* Section Title */}
      <div className="text-center mb-12">
        <p className="text-sm uppercase text-gray-500 mb-2">Limited Offers</p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Seasonal Sale</h2>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {limitedProducts.map((product) => (
          <div
            key={product.id}
            className="group border border-gray-200 rounded-lg overflow-hidden shadow hover:shadow-lg transition-transform duration-500 hover:scale-105"
          >
            <div className="relative h-72 w-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-800 font-bold mb-4">{product.price}</p>
              <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
