"use client";
import { useState } from "react";
import Image from "next/image";
import { Edit, Package, Settings, LogOut, Upload, Heart, MapPin } from "lucide-react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [profile, setProfile] = useState({
    name: "Fahim Khan",
    email: "fahim@example.com",
    phone: "+91 9876543210",
    address: "123 Fashion Street, Mumbai, India",
  });

  const [preview, setPreview] = useState(
    "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=400&q=80"
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const wishlistItems = [
    {
      id: 1,
      name: "Classic White Sneakers",
      price: "₹2,499",
      img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Black Oversized Hoodie",
      price: "₹1,899",
      img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Denim Jacket",
      price: "₹2,999",
      img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const savedAddresses = [
    {
      id: 1,
      title: "Home",
      address: "123 Fashion Street, Mumbai, India",
      phone: "+91 9876543210",
    },
    {
      id: 2,
      title: "Office",
      address: "TechPark Tower, Andheri East, Mumbai",
      phone: "+91 9123456789",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1F2937] px-4 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* LEFT: Profile Card */}
        <div className="bg-white shadow-md rounded-2xl p-6 text-center">
          <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-[#2563EB] group">
            <Image
              src={preview}
              alt="Profile"
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white cursor-pointer transition">
              <Upload size={20} />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          <h2 className="text-xl font-semibold mt-4">{profile.name}</h2>
          <p className="text-gray-500 text-sm">{profile.email}</p>

          <button className="mt-4 bg-gradient-to-r hover:opacity-90 from-[#2563EB] to-[#D946EF] text-white px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 mx-auto">
            <Edit size={16} /> Edit Profile
          </button>

          {/* Sidebar Tabs */}
          <div className="mt-8 border-t pt-5 space-y-3 text-sm">
            {[
              "overview",
              "orders",
              "wishlist",
              "addresses",
              "settings",
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full py-2 rounded-lg font-medium transition ${
                  activeTab === tab
                    ? "bg-[#2563EB]/10 text-[#2563EB]"
                    : "hover:bg-gray-100"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}

            <button className="w-full py-2 rounded-lg font-medium text-red-500 hover:bg-red-50 flex items-center justify-center gap-2 transition">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {/* RIGHT: Tab Content */}
        <div className="md:col-span-2 bg-white shadow-md rounded-2xl p-6">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div>
              <h3 className="text-xl font-semibold mb-4">Account Overview</h3>
              <p className="text-gray-600">
                Welcome back, <span className="font-medium">{profile.name}</span> 👋
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                <div className="bg-[#2563EB]/10 rounded-xl p-4 text-center">
                  <h4 className="text-2xl font-bold text-[#2563EB]">12</h4>
                  <p className="text-sm text-gray-500">Orders</p>
                </div>
                <div className="bg-[#D946EF]/10 rounded-xl p-4 text-center">
                  <h4 className="text-2xl font-bold text-[#D946EF]">3</h4>
                  <p className="text-sm text-gray-500">Wishlist Items</p>
                </div>
                <div className="bg-[#1F2937]/10 rounded-xl p-4 text-center">
                  <h4 className="text-2xl font-bold text-[#1F2937]">2</h4>
                  <p className="text-sm text-gray-500">Saved Addresses</p>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Package size={20} /> Order History
              </h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-gray-50 rounded-xl p-4"
                  >
                    <div>
                      <h4 className="font-medium">Order #{1000 + i}</h4>
                      <p className="text-sm text-gray-500">
                        2 items • ₹{999 * i}
                      </p>
                    </div>
                    <span className="text-sm text-green-600 font-medium">
                      Delivered
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === "wishlist" && (
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Heart size={20} className="text-[#D946EF]" /> My Wishlist
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
                  >
                    <Image
                      src={item.img}
                      alt={item.name}
                      width={400}
                      height={300}
                      className="object-cover w-full h-40"
                    />
                    <div className="p-4 text-center">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{item.price}</p>
                      <button className="hover:opacuty-90 bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white px-4 py-2 rounded-lg text-sm transition">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === "addresses" && (
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-[#2563EB]" /> Saved Addresses
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-[#2563EB] transition"
                  >
                    <h4 className="font-semibold text-[#2563EB]">{addr.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{addr.address}</p>
                    <p className="text-sm text-gray-500 mt-1">{addr.phone}</p>
                    <button className="mt-3 text-sm bg-[#2563EB]/10 text-[#2563EB] px-4 py-1.5 rounded-full hover:bg-gradient-to-r hover:from-[#2563EB] hover:to-[#D946EF] hover:text-white transition">
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Settings size={20} /> Account Settings
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Address</label>
                  <textarea
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#2563EB]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-[#2563EB] hover:bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-white px-5 py-2 rounded-lg font-medium transition"
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
