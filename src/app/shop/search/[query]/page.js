// app/shop/search/[query]/page.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import shopData from "@/app/data/shop.json";

export default function SearchPage( {params} ) {
  const { query } = params;
  // const  query  = "white t-shirt";
  const [data, setData] = useState(null);
  
  useEffect(() => {
    setData(shopData);
  }, []);
  
  if (!data) return <p className="text-center py-20">Loading...</p>;
  // Dummy products for example
  // const products = [
  //   {
  //     id: 1,
  //     name: "Classic White T-Shirt",
  //     category: "Men",
  //     price: 29.99,
  //     image: "https://images.unsplash.com/photo-1593032465170-90302893606b?auto=format&fit=crop&w=800&q=80",
  //   },
  //   {
  //     id: 2,
  //     name: "Red Sneakers",
  //     category: "Men",
  //     price: 79.99,
  //     image: "https://images.unsplash.com/photo-1578976651041-4ac0e88be238?auto=format&fit=crop&w=800&q=80",
  //   },
  //   {
  //     id: 3,
  //     name: "Blue Jeans",
  //     category: "Men",
  //     price: 49.99,
  //     image: "https://images.unsplash.com/photo-1582549198854-f3e63f740f99?auto=format&fit=crop&w=800&q=80",
  //   },
  // ];

  // Filter products based on query
  const filteredProducts = data.products.filter((p) =>
    // p.name.toLowerCase().includes(query.toLowerCase())
    p.name.toLowerCase().replace(/[^a-z0-9]/g, "").includes(
      query.toLowerCase().replace(/[^a-z0-9]/g, "")
    )
  );
  console.log(filteredProducts);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-[#F9FAFB]">
      <h1 className="text-3xl font-bold text-[#1F2937] mb-8">
        Search Results for: <span className="text-[#2563EB]">{query}</span>
      </h1>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <Link href={`/product-page/${product.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}>
                <div className="relative w-full h-60">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 text-center">
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-[#2563EB] font-bold mt-2">${product.price}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
