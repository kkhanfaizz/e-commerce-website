"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import shopData from "./../../../data/shop.json";

export default function SubCategoryPage() {
  const { category, subcategory } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(shopData);
  }, []);

  if (!data) return <p className="text-center py-20">Loading...</p>;

  const filtered = data.products.filter(
    (p) =>
      p.category.toLowerCase() === category &&
      p.subcategory?.toLowerCase() === subcategory
  );

  return (
    <section className="bg-[#F9FAFB] min-h-screen py-16 text-[#1F2937]">
      <div className="text-center mb-10">
        <h2 className="text-[#2563EB] uppercase tracking-wide text-sm font-semibold">
          {category}
        </h2>
        <h1 className="text-4xl md:text-5xl font-bold capitalize">
          {subcategory}
        </h1>
      </div>

      <div className="max-w-7xl mx-auto grid gap-8 px-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.length > 0 ? (
          filtered.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -5 }}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <div className="relative w-full h-60">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-[#2563EB] font-bold mt-2">{product.price}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No products found in this subcategory.
          </p>
        )}
      </div>
    </section>
  );
}
