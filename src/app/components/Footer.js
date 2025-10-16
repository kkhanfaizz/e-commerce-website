"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Shop: ["Men", "Women", "Kids", "Accessories", "Sale"],
    Help: ["Shipping", "Returns", "FAQ", "Track Order", "Support"],
    Company: ["About Us", "Careers", "Contact", "Privacy Policy", "Terms"],
  };

  const social = [
    { icon: <Facebook size={18} />, link: "#" },
    { icon: <Twitter size={18} />, link: "#" },
    { icon: <Instagram size={18} />, link: "#" },
    { icon: <Linkedin size={18} />, link: "#" },
  ];

  return (
    <footer className="bg-[#1F2937] text-gray-300 relative overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2563EB]/10 to-[#D946EF]/10 opacity-60"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-white mb-3"
          >
            <span className="bg-gradient-to-r from-[#2563EB] to-[#D946EF] bg-clip-text text-transparent">
              StreetStyle
            </span>
          </motion.h2>
          <p className="text-sm leading-relaxed mb-5">
            Discover the latest trends in streetwear fashion.  
            Quality, comfort, and style — made for the bold.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            {social.map((s, i) => (
              <a
                key={i}
                href={s.link}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white hover:opacity-90 transition"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        {Object.entries(footerLinks).map(([section, links], i) => (
          <div key={i}>
            <h3 className="text-white text-lg font-semibold mb-4 relative">
              {section}
              <span className="absolute bottom-0 left-0 w-10 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#D946EF]"></span>
            </h3>
            <ul className="space-y-2 mt-4">
              {links.map((item, index) => (
                <li key={index}>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8 py-6 text-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} StreetStyle. All rights reserved.
        </p>
      </div>

      {/* Scroll to top */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute right-6 bottom-6"
      >
        <a
          href="#top"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white shadow-lg hover:opacity-90 transition"
        >
          ↑
        </a>
      </motion.div>
    </footer>
  );
}
