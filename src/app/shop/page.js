"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Filter, ArrowUpDown } from "lucide-react";
import shopData from "./../data/shop.json";

export default function ShopPage() {
  const [data, setData] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sortOption, setSortOption] = useState("Default");
  const [visibleCount, setVisibleCount] = useState(8); // 👈 initial visible products

  useEffect(() => {
    setData(shopData);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        setVisibleCount((prev) => prev + 4); // 👈 Load 4 more on scroll
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!data) return <p className="text-center py-20">Loading...</p>;

  // 🧮 Filtering
  let filteredProducts =
    selectedFilter === "All"
      ? data.products
      : data.products.filter((p) => p.category === selectedFilter);

  // 🔢 Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = parseFloat(a.price.replace("$", ""));
    const priceB = parseFloat(b.price.replace("$", ""));

    switch (sortOption) {
      case "Price: Low → High":
        return priceA - priceB;
      case "Price: High → Low":
        return priceB - priceA;
      case "Name: A → Z":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // ✨ Slice based on scroll count
  const visibleProducts = sortedProducts.slice(0, visibleCount);

  return (
    <section className="bg-[#F9FAFB] text-[#1F2937] min-h-screen py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <h2 className="text-[#2563EB] uppercase tracking-wide text-sm font-semibold">
          {data.subtitle}
        </h2>
        <h1 className="text-4xl md:text-5xl font-bold mt-2">{data.title}</h1>
      </div>

      {/* Filters + Sorting */}
      <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 max-w-5xl mx-auto mb-10 px-6">
        {/* Category Filters */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <Filter size={18} className="text-[#2563EB]" />
          {data.filters.map((f, i) => (
            <button
              key={i}
              onClick={() => setSelectedFilter(f)}
              className={`px-5 py-2 rounded-full border transition ${
                selectedFilter === f
                  ? "bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white"
                  : "border-gray-300 hover:border-[#2563EB] hover:text-[#2563EB]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 bg-white">
          <ArrowUpDown size={18} className="text-[#2563EB]" />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="outline-none bg-transparent text-sm"
          >
            <option>Default</option>
            <option>Price: Low → High</option>
            <option>Price: High → Low</option>
            <option>Name: A → Z</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid gap-8 px-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map((product) => (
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
              <button className="mt-4 w-full bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white py-2 rounded-lg hover:opacity-90 transition">
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Loading Indicator */}
      {visibleCount < sortedProducts.length && (
        <p className="text-center mt-10 text-gray-500 animate-pulse">
          Loading more products...
        </p>
      )}
    </section>
  );
}
