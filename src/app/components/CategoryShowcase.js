import Link from "next/link";

const categories = [
  
];

export default function CategoryShowcase(categoryData) {
  
    console.log(categoryData)
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-[#2563EB] font-semibold uppercase tracking-wider">
            {categoryData.data[0].subtitle}
          </h2>
          <h3 className="text-4xl font-bold text-gray-800 mt-2">
            {categoryData.data[0].title}
          </h3>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categoryData.data[0].items.map((cat, i) => (
            <Link
              key={i}
              href={cat.link}
              className="relative group overflow-hidden rounded-2xl shadow-md"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>

              {/* Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                <h4 className="text-2xl font-semibold mb-3">{cat.name}</h4>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#2563EB] to-[#D946EF] hover:bg-pink-600 px-5 py-2 rounded-full text-sm font-medium shadow-lg">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
