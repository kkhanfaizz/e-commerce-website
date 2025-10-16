"use client";
import Image from "next/image";
import {Facebook, Twitter, Instagram, Linkedin} from "lucide-react";

export default function ContactPage() {
    return (
        <section className="bg-[#F9FAFB] text-[#1F2937] min-h-screen">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                <h4 className="text-[#2563EB] uppercase tracking-wide font-semibold">
                    Contact Us
                </h4>
                <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
                    Get in Touch With Us
                </h1>
                <p className="max-w-2xl mx-auto text-gray-600 text-lg">
                    Have questions, suggestions, or just want to say hi? Reach out and we’ll get
                    back to you as soon as possible.
                </p>
            </div>

            {/* Contact Form Section */}
            <div
                className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 pb-20">
                {/* Left: Form */}
                <div className="space-y-6">
                    <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=800&q=80"
                            alt="Contact Image"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-500"/>
                    </div>

                    <form className="space-y-4">
                        <textarea
                            placeholder="Your Message"
                            rows={5}
                            className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] hover:ring-[#D946EF] transition-all duration-300"
                            required/>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] hover:ring-[#D946EF] transition-all duration-300"
                            required/>
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] hover:ring-[#D946EF] transition-all duration-300"
                            required/>
                        <input
                            type="text"
                            placeholder="Subject"
                            className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB] hover:ring-[#D946EF] transition-all duration-300"/>
                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white font-semibold rounded-lg hover:scale-105 transition-transform duration-300">
                            Send Message
                        </button>
                    </form>

                    {/* Social & Share */}
                    <div className="flex items-center gap-3 mt-6 text-gray-500">
                        <span>Share:</span>
                        <Facebook className="hover:text-[#2563EB] cursor-pointer"/>
                        <Twitter className="hover:text-[#2563EB] cursor-pointer"/>
                        <Instagram className="hover:text-[#D946EF] cursor-pointer"/>
                        <Linkedin className="hover:text-[#2563EB] cursor-pointer"/>
                    </div>
                </div>

                {/* Right: Contact Info */}
                <div className="space-y-6 bg-white p-8 rounded-2xl shadow-md">
                    <h2 className="text-2xl font-bold">Our Contact Info</h2>
                    <p className="text-gray-600">
                        123 Street Name,<br/>City, Country<br/>ZIP 12345
                    </p>
                    <p className="text-gray-600">Email: support@streetwear.com</p>
                    <p className="text-gray-600">Phone: +123 456 7890</p>

                    <div className="mt-4">
                        <h3 className="font-semibold mb-2">Follow Us</h3>
                        <div className="flex gap-3">
                            <Facebook className="hover:text-[#2563EB] cursor-pointer"/>
                            <Twitter className="hover:text-[#2563EB] cursor-pointer"/>
                            <Instagram className="hover:text-[#D946EF] cursor-pointer"/>
                            <Linkedin className="hover:text-[#2563EB] cursor-pointer"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
