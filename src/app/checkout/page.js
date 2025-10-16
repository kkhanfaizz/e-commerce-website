"use client";
import { useState } from "react";

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    paymentMethod: "credit",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
    orderNotes: "",
  });

  const cartItems = [
    { id: 1, name: "Classic White T-Shirt", price: 29.99, qty: 1 },
    { id: 2, name: "Red Sneakers", price: 79.99, qty: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.paymentMethod === "credit") {
      if (!formData.cardNumber || !formData.cardName || !formData.expiry || !formData.cvv) {
        alert("Please fill in all credit card details.");
        return;
      }
    }
    alert(`Payment successful via ${formData.paymentMethod === "credit" ? "Credit Card" : "PayPal"}!`);
    console.log(formData);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-[#F9FAFB]">
      <h1 className="text-3xl font-bold text-[#1F2937] mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Billing / Shipping + Payment + Notes */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 bg-white p-6 rounded-lg shadow-lg space-y-6"
        >
          <h2 className="text-2xl font-bold text-[#1F2937] mb-4">Billing & Shipping</h2>

          {/* Billing Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
          </div>

          <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Street Address" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
            <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
            <input type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="ZIP / Postal Code" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
          </div>

          <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="Country" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />

          {/* Payment Method */}
          <div className="mt-6">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-3">Payment Method</h2>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="paymentMethod" value="credit" checked={formData.paymentMethod === "credit"} onChange={handleChange} className="accent-[#2563EB]" />
                Credit Card
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="paymentMethod" value="paypal" checked={formData.paymentMethod === "paypal"} onChange={handleChange} className="accent-[#2563EB]" />
                PayPal
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === "cod"} onChange={handleChange} className="accent-[#2563EB]" />
                Cash on Delivery
              </label>
            </div>
          </div>

          {/* Credit Card Fields */}
          {formData.paymentMethod === "credit" && (
            <div className="mt-4 space-y-4">
              <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="Card Number" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
              <input type="text" name="cardName" value={formData.cardName} onChange={handleChange} placeholder="Name on Card" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
                <input type="text" name="cvv" value={formData.cvv} onChange={handleChange} placeholder="CVV" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" required />
              </div>
            </div>
          )}

          {/* Order Notes */}
          <div className="mt-6">
            <h2 className="text-2xl font-bold text-[#1F2937] mb-2">Order Notes (Optional)</h2>
            <textarea name="orderNotes" value={formData.orderNotes} onChange={handleChange} placeholder="Notes about your order..." rows={4} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2563EB]" />
          </div>

          {/* Place Order / PayPal */}
          {formData.paymentMethod === "paypal" ? (
            <button type="button" onClick={handleSubmit} className="w-full py-3 bg-[#FFB830] text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300 mt-4">
              Pay with PayPal
            </button>
          ) : (
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300 mt-4">
              Place Order
            </button>
          )}
        </form>

        {/* Right: Order Summary */}
        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4 sticky top-10 h-fit">
          <h2 className="text-xl font-bold text-[#1F2937]">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between text-[#1F2937]">
              <span>{item.name} x {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <p className="flex justify-between text-[#1F2937] font-bold mt-2">
            Total: <span>${subtotal.toFixed(2)}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
