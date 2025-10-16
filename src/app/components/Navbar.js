"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, User, Search } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [userDropdown, setUserDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = {
    Men: ["T-Shirts", "Hoodies", "Sneakers", "Jackets"],
    Women: ["Tops", "Dresses", "Heels", "Handbags"],
    Kids: ["T-Shirts", "Shorts", "Sneakers"],
    Accessories: ["Caps", "Belts", "Watches", "Sunglasses"],
  };

  const userOptions = ["Profile", "Orders", "Logout"];

  const suggestions = [
    "Classic White T-Shirt",
    "Slim Fit Jeans",
    "Hooded Sweatshirt",
    "Leather Jacket",
    "Casual Sneakers",
    "Floral Summer Dress",
    "Denim Jacket",
    "High-Waist Jeans",
    "Silk Blouse",
    "Running Sneakers",
    "Kids Cotton T-Shirt",
    "Kids Denim Shorts",
    "Kids Hoodie",
    "Kids Sneakers",
    "Leather Belt",
    "Aviator Sunglasses",
    "Digital Watch",
    "Canvas Backpack",
  ];

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 relative">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900 tracking-wide">
          Style<span className="text-[#2563EB]">Hub</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-6 font-medium text-gray-700">
          <li>
            <Link href="/">Home</Link>
          </li>

          {/* Shop Mega Menu */}
          <li
            className="relative group"
            onMouseEnter={() => setHoveredMenu("shop")}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <button className="hover:text-[#2563EB] transition">
              <Link href="/shop">Shop</Link>
            </button>

            {hoveredMenu === "shop" && (
              <div className="absolute left-0 top-full pt-3 w-[800px] z-50">
                <div className="bg-white shadow-lg border border-gray-100 rounded-lg p-6 grid grid-cols-4 gap-6">
                  {Object.entries(categories).map(([title, items]) => (
                    <div key={title}>
                      <h4 className="text-lg font-semibold mb-3 text-gray-800 border-b pb-1 border-gray-200">
                        <Link href={`/shop/${title.toLowerCase()}`}>{title}</Link>
                      </h4>
                      <ul className="space-y-2">
                        {items.map((item) => (
                          <li key={item}>
                            <Link
                              href={`/shop/${title.toLowerCase()}/${item.toLowerCase()}`}
                              className="block text-gray-600 hover:text-[#2563EB] transition"
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>

        </ul>

        {/* Icons for Mobile */}
        <div className="flex items-center space-x-4">
          
          
          {/* Search */}
          <div className="relative hidden md:inline-block">
            <div className="flex items-center border rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#2563EB]">
              <Search size={20} className="text-gray-800 ml-2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-2 py-1 w-64 focus:outline-none"
              />
            </div>

            {searchQuery && filteredSuggestions.length > 0 && (
              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg z-50">
                {filteredSuggestions.map((item, i) => (
                  <Link
                    href={`/shop/search/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    key={i}
                    className="block px-3 py-2 hover:bg-[#F0F9FF] transition"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-6 h-6 text-gray-800 hover:text-[#2563EB] transition" />
            <span className="absolute -top-2 -right-2 bg-[#D946EF] text-white text-xs px-1 rounded-full">
              2
            </span>
          </Link>

          {/* User */}
          <div className="relative hidden md:inline-block">
            <button
              onMouseEnter={() => setUserDropdown(true)}
              onMouseLeave={() => setUserDropdown(false)}
              className="flex items-center gap-2 hover:text-[#2563EB] transition"
            >
              <Link href="/profile" className="flex">
                <User size={20} />
                <span>Hi, John</span>
              </Link>
            </button>

            {/* {userDropdown && (
              <div className="absolute right-0 top-full z-50">
                <div
                  onMouseEnter={() => setUserDropdown(true)}
                  onMouseLeave={() => setUserDropdown(false)}
                  className=" pt-2 w-40 bg-white border border-gray-100 rounded-lg shadow-lg "
                >
                  {userOptions.map((opt) => (
                    <Link
                      href={`/${opt.toLowerCase()}`}
                      key={opt}
                      className="block px-4 py-2 hover:bg-gradient-to-r from-[#2563EB] to-[#D946EF] text-gray-600 hover:text-white rounded transition"
                    >
                      {opt}
                    </Link>
                  ))}
                </div>
              </div>
            )} */}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <ul className="flex flex-col py-4 space-y-3 font-medium text-gray-700">
            <li>
              <Link href="/" className="px-4" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="px-4" onClick={() => setOpen(false)}>
                Shop
              </Link>
            </li>

            {/* Mobile Mega Menu */}
            {Object.entries(categories).map(([title, items]) => (
              <li key={title} className="w-full">
                <details className="w-full">
                  <summary className="px-4 py-2 cursor-pointer hover:text-[#2563EB] transition">
                    {title}
                  </summary>
                  <ul className="pl-6 py-2 space-y-1">
                    {items.map((item) => (
                      <li key={item}>
                        <Link
                          href={`/shop/${title.toLowerCase()}/${item.toLowerCase()}`}
                          onClick={() => setOpen(false)}
                          className="block hover:text-[#2563EB] transition"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}

            <li>
              <Link href="/about"  className="px-4" onClick={() => setOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="px-4" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>

            

            {/* Mobile User */}
            <li className="w-full">
              <details className="w-full">
                <summary className="px-4 py-2 cursor-pointer hover:text-[#2563EB] transition">
                  <Link href={`/profile`}>
                    Hi, John
                  </Link>
                </summary>
                {/* <ul className="pl-6 py-2 space-y-1">
                  {userOptions.map((opt) => (
                    <li key={opt}>
                      <Link
                        href={`/${opt.toLowerCase()}`}
                        onClick={() => setOpen(false)}
                        className="block hover:text-[#2563EB] transition"
                      >
                        {opt}
                      </Link>
                    </li>
                  ))}
                </ul> */}
              </details>
            </li>
          </ul>
          
          {/* Search */}
          <div className=" p-4 pt-0">
            <div className="relative">
              <div className="flex items-center border rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#2563EB]">
                <Search size={20} className="text-gray-800 ml-2" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-2 py-1 w-64 focus:outline-none"
                />
              </div>

              {searchQuery && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg z-50">
                  {filteredSuggestions.map((item, i) => (
                    <Link
                      href={`/shop/search/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      key={i}
                      className="block px-3 py-2 hover:bg-[#F0F9FF] transition"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
