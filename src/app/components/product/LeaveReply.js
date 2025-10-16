"use client";
import { useState } from "react";

export default function LeaveReply() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    comment: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted comment:", formData);
    alert("✅ Your comment has been submitted!");
    setFormData({ name: "", email: "", website: "", comment: "" });
  };

  return (
    <section className="bg-[#F9FAFB] py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-[#1F2937] mb-2 text-center">
          Leave a Reply
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Your email address will not be published. Required fields are marked *
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
        >
          {/* Comment Box */}
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Write your comment..."
            rows={5}
            className="w-full border border-gray-300 rounded-xl p-4 text-gray-700 bg-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition"
            required
          />

          {/* Name / Email / Website */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name *"
              className="w-full border border-gray-300 rounded-xl p-3 text-gray-700 bg-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email *"
              className="w-full border border-gray-300 rounded-xl p-3 text-gray-700 bg-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition"
              required
            />
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="Your Website (Optional)"
              className="w-full border border-gray-300 rounded-xl p-3 text-gray-700 bg-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center pt-2">
            <button
              type="submit"
              className="px-8 py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-[#2563EB] to-[#D946EF] hover:opacity-90 transition duration-200 shadow-md hover:shadow-lg"
            >
              Submit Comment
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
