"use client";
import { motion } from "framer-motion";

export default function NewsletterSignup() {
  return (
    <section className="relative bg-[#F9FAFB] py-20 px-4 text-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/10 to-[#D946EF]/10"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-2xl mx-auto bg-white/40 backdrop-blur-md rounded-3xl p-10 shadow-lg border border-white/40"
      >
        <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">
          Stay in the Loop
        </h3>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] mb-6">
          Join Our Fashion Community
        </h2>
        <p className="text-gray-600 mb-8">
          Be the first to know about exclusive drops, style inspo, and flash
          sales.
        </p>

        <form className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full sm:w-2/3 px-5 py-3 rounded-full border border-gray-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white px-6 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition"
          >
            Subscribe
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
