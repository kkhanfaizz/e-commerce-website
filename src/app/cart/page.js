"use client";
import Image from "next/image";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import RelatedProducts from "../components/product/RelatedProducts";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Classic White T-Shirt",
      category: "Men",
      price: 29.99,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Red Sneakers",
      category: "Men",
      price: 79.99,
      qty: 2,
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    },
  ]);

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);


  const handleQty = (id, type) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: type === "inc" ? item.qty + 1 : Math.max(item.qty - 1, 1) }
          : item
      )
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = (subtotal - discount).toFixed(2);

  const applyPromo = () => {
    if (promoCode.toUpperCase() === "SAVE10") {
      setDiscount(subtotal * 0.1);
      alert("Promo code applied: 10% off!");
    } else {
      setDiscount(0);
      alert("Invalid promo code");
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-[#F9FAFB]">
      <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Cart Items */}
        <div className="md:col-span-2 space-y-6">
          {/* Promo Code */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter Promo Code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
            <button
              onClick={applyPromo}
              className="px-4 py-2 bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white rounded-md hover:bg-gradient-to-r hover:from-[#2563EB] hover:to-[#D946EF] transition"
            >
              Apply
            </button>
          </div>

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 border border-gray-100 rounded-lg bg-white shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-full md:w-32 h-32 relative rounded overflow-hidden border border-gray-200">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>

              <div className="flex-1 space-y-1">
                <h2 className="text-lg font-semibold text-[#1F2937]">{item.name}</h2>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-[#2563EB] font-bold mt-1">${item.price}</p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    className="px-2 py-1 border rounded hover:bg-[#D946EF] hover:text-white transition"
                    onClick={() => handleQty(item.id, "dec")}
                  >
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button
                    className="px-2 py-1 border rounded hover:bg-[#2563EB] hover:text-white transition"
                    onClick={() => handleQty(item.id, "inc")}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="text-red-500 hover:text-red-700 transition mt-2 md:mt-0"
                onClick={() => handleRemove(item.id)}
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          {/* You May Also Like */}
          <RelatedProducts />
        </div>

        {/* Right: Sticky Summary */}
        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4 sticky top-10 h-fit">
          <h2 className="text-xl font-bold text-[#1F2937]">Order Summary</h2>
          <p className="flex justify-between text-[#1F2937]">
            Subtotal: <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </p>
          {discount > 0 && (
            <p className="flex justify-between text-[#2563EB]">
              Discount: <span className="font-semibold">-${discount.toFixed(2)}</span>
            </p>
          )}
          <p className="flex justify-between text-[#1F2937] font-bold">
            Total: <span className="font-semibold">${total}</span>
          </p>
          <p className="text-gray-500 text-sm">Taxes and shipping calculated at checkout.</p>
          <button className="w-full py-3 bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </section>
  );
}
