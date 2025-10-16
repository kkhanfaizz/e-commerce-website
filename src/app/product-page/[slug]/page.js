"use client";

import { useState } from "react";
import Image from "next/image";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import ProductTabs from "@/app/components/product/ProductTabs";
import RelatedProducts from "@/app/components/product/RelatedProducts";
import LeaveReply from "@/app/components/product/LeaveReply";

export default function ProductDetail() {
  const data = [
    {
      id: 1,
      category: "Men",
      name: "Classic White T-Shirt",
      price: 29.99,
      shortDescription:
        "A versatile white t-shirt made with 100% organic cotton. Comfortable and stylish for everyday wear.",
      images: [
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      ],
      sizes: ["S", "M", "L", "XL"],
      colors: ["White", "Black", "Gray"],
    },
  ];

  const product = data[0];
  console.log(product.images[0])
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);

  const handleQuantity = (type) => {
    if (type === "inc") setQuantity(quantity + 1);
    if (type === "dec" && quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <section className="bg-[#F9FAFB] text-[#1F2937] min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT — Images */}
        <div className="space-y-6">
          <div className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Thumbnail Gallery */}
          <div className="flex gap-3 justify-center">
            {product.images.map((img, i) => (
              <div
                key={i}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-300 ${
                  mainImage === img
                    ? "border-[#2563EB] scale-105"
                    : "border-gray-200 hover:border-[#D946EF]"
                }`}
                onClick={() => setMainImage(img)}
              >
                <Image
                  src={img}
                  alt={`thumb-${i}`}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Details */}
        <div className="flex flex-col space-y-5">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            {product.category}
          </p>

          <h1 className="text-4xl font-extrabold">{product.name}</h1>
          <p className="text-2xl font-semibold text-[#2563EB]">
            ${product.price}
          </p>

          <p className="text-gray-700 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Size and Color */}
          <div className="flex flex-wrap gap-6 mt-3">
            <div>
              <label className="block text-sm font-medium mb-1">Size</label>
              <select className="border px-3 py-2 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                {product.sizes.map((size, i) => (
                  <option key={i} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <select className="border px-3 py-2 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]">
                {product.colors.map((color, i) => (
                  <option key={i} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3 mt-3">
            <span className="font-medium">Quantity:</span>
            <button
              className="border px-3 py-1 rounded-lg bg-white hover:bg-[#F3F4F6] transition"
              onClick={() => handleQuantity("dec")}
            >
              -
            </button>
            <span className="font-semibold text-lg">{quantity}</span>
            <button
              className="border px-3 py-1 rounded-lg bg-white hover:bg-[#F3F4F6] transition"
              onClick={() => handleQuantity("inc")}
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <button className="mt-6 w-full py-3 rounded-2xl font-semibold text-white text-lg bg-gradient-to-r from-[#2563EB] to-[#D946EF] hover:opacity-90 shadow-md transition-all duration-300">
            Add to Cart
          </button>

          {/* Social Share */}
          <div className="flex items-center gap-4 mt-6 text-gray-500">
            <span className="font-medium">Share:</span>
            <Facebook className="hover:text-[#2563EB] cursor-pointer transition" />
            <Twitter className="hover:text-[#2563EB] cursor-pointer transition" />
            <Instagram className="hover:text-[#D946EF] cursor-pointer transition" />
            <Linkedin className="hover:text-[#2563EB] cursor-pointer transition" />
          </div>
        </div>
      </div>

      {/* Tabs + Related Products */}
      <div className="max-w-7xl mx-auto mt-16 space-y-16">
        <ProductTabs />
        <RelatedProducts />
        <LeaveReply />
      </div>
    </section>
  );
}
