"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Ava Johnson",
    role: "Fashion Blogger",
    review:
      "I absolutely love the quality and fit! The streetwear vibes are on point — will definitely shop again.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Noah Smith",
    role: "Content Creator",
    review:
      "Super trendy collection with bold colors. Fast delivery and great customer support. 10/10!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Liam Brown",
    role: "Designer",
    review:
      "I get compliments every time I wear these outfits. Stylish and comfortable — the best combo!",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % testimonials.length),
      4000
    );
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-[#F9FAFB] py-16 px-6 text-center relative overflow-hidden">
      <h2 className="text-3xl font-bold text-[#1F2937] mb-10 uppercase tracking-wide">
        What Our Customers Say
      </h2>

      <div className="max-w-3xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="p-6 bg-white rounded-2xl shadow-lg"
          >
            <div className="flex flex-col items-center space-y-4">
              <Image
                src={testimonials[index].image}
                alt={testimonials[index].name}
                width={80}
                height={80}
                className="rounded-full border-4 border-[#2563EB]"
              />
              <p className="text-gray-600 italic text-lg max-w-xl">
                “{testimonials[index].review}”
              </p>
              <h4 className="text-[#1F2937] font-semibold text-xl">
                {testimonials[index].name}
              </h4>
              <span className="text-[#D946EF] text-sm">{testimonials[index].role}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 text-[#2563EB] hover:text-[#D946EF] text-3xl font-bold"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-[#2563EB] hover:text-[#D946EF] text-3xl font-bold"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-[#2563EB]" : "bg-gray-300"
            }`}
          ></span>
        ))}
      </div>
    </section>
  );
}
