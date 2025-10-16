"use client";
import Image from "next/image";
import { Leaf, Sparkles, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="bg-[#F9FAFB] text-[#1F2937] min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h4 className="text-[#2563EB] uppercase tracking-wide font-semibold">
          About Us
        </h4>
        <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
          Our Journey in Style & Innovation
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 text-lg">
          We blend comfort, creativity, and culture to create timeless
          streetwear. Every piece we design is a reflection of individuality and
          confidence.
        </p>
      </div>

      {/* Image + Story Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 pb-20">
        <div className="relative w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
            alt="About Us"
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed">
            Founded with a passion for authentic design and premium quality,
            our brand brings you pieces that blend creativity and everyday
            culture. We’re driven by the goal to make fashion comfortable,
            expressive, and sustainable.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Every collection we create tells a story — one of confidence,
            motion, and creativity. From bold hoodies to clean minimal tees, our
            designs empower self-expression.
          </p>
        </div>
      </div>

      {/* Brand Values Section */}
      <div className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Sustainability */}
            <div className="p-8 rounded-2xl shadow-sm hover:shadow-md transition bg-[#F9FAFB]">
              <Leaf className="mx-auto text-[#2563EB]" size={40} />
              <h3 className="mt-4 text-xl font-semibold">Sustainability</h3>
              <p className="text-gray-600 mt-2">
                We use eco-friendly fabrics and ethical production methods to
                reduce our footprint and protect our planet.
              </p>
            </div>

            {/* Quality */}
            <div className="p-8 rounded-2xl shadow-sm hover:shadow-md transition bg-[#F9FAFB]">
              <Shield className="mx-auto text-[#2563EB]" size={40} />
              <h3 className="mt-4 text-xl font-semibold">Quality</h3>
              <p className="text-gray-600 mt-2">
                Our commitment to quality ensures every item is crafted to last,
                blending durability with unmatched comfort.
              </p>
            </div>

            {/* Innovation */}
            <div className="p-8 rounded-2xl shadow-sm hover:shadow-md transition bg-[#F9FAFB]">
              <Sparkles className="mx-auto text-[#2563EB]" size={40} />
              <h3 className="mt-4 text-xl font-semibold">Innovation</h3>
              <p className="text-gray-600 mt-2">
                We constantly evolve with trends and technology to deliver
                cutting-edge designs that redefine streetwear fashion.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gradient-to-r from-[#2563EB] to-[#D946EF] py-16 text-white text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="max-w-2xl mx-auto text-lg">
            To redefine everyday fashion with sustainability, inclusivity, and
            bold design. We aim to inspire creativity and confidence in everyone
            who wears our products.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-10">Meet Our Creative Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              name: "Ava Martinez",
              role: "Creative Director",
              img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Liam Johnson",
              role: "Lead Designer",
              img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
            },
            {
              name: "Sophia Brown",
              role: "Marketing Head",
              img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
            },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              <div className="relative w-full h-64">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
