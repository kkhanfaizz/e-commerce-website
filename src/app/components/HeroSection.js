import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1920&q=80')",
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-pink-700/60 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center px-4">
        <p className="text-lg font-medium uppercase tracking-widest text-pink-300">
          New Collection 2025
        </p>
        <h1 className="text-5xl md:text-6xl font-extrabold mt-3 mb-6">
          Discover Your <span className="text-[#2563EB]">Style</span>
        </h1>
        <p className="text-gray-200 max-w-xl mx-auto mb-8">
          Explore the latest trends in streetwear fashion and make your look
          stand out. Designed for comfort, made for you.
        </p>
        <Link
          href="/shop"
          className="bg-gradient-to-r from-[#2563EB] to-[#D946EF] hover:bg-pink-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-transform hover:scale-105"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}
