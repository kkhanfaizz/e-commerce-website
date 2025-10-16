"use client";

import { useState } from "react";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("description");

  const description =
    "This classic t-shirt is made from 100% organic cotton, soft and breathable. Perfect for everyday wear.";
  const additionalInfo = [
    "Material: 100% Organic Cotton",
    "Machine Washable",
    "Available in multiple colors",
    "Made ethically",
  ];
  const reviews = [
    { name: "Alice Johnson", date: "Oct 5, 2025", comment: "Love the quality and fit!" },
    { name: "Mark Smith", date: "Oct 4, 2025", comment: "Very comfortable, will buy again." },
    { name: "Sarah Lee", date: "Oct 3, 2025", comment: "Nice material and color." },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 bg-[#F9FAFB] rounded-2xl shadow-sm border border-gray-100">
      {/* Tabs Header */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-8">
        {[
          { id: "description", label: "Description" },
          { id: "additional", label: "Additional Info" },
          { id: "reviews", label: `Reviews (${reviews.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative py-2 px-5 text-sm md:text-base font-semibold rounded-t-lg transition-all duration-300 ${
              activeTab === tab.id
                ? "text-[#2563EB]"
                : "text-gray-500 hover:text-[#D946EF]"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563EB] to-[#D946EF] rounded-t-lg"></span>
            )}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      <div className="text-[#1F2937] space-y-6">
        {activeTab === "description" && (
          <p className="text-gray-700 text-lg leading-relaxed">{description}</p>
        )}

        {activeTab === "additional" && (
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {additionalInfo.map((info, i) => (
              <li key={i}>{info}</li>
            ))}
          </ul>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-5">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-[#2563EB]">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
                <p className="mt-2 text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
