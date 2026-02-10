"use client";

import { useState } from "react";
import MenuCard from "../../shared/menu_card";
import { products } from "../../../assets/static_file/products";
import { Sparkles } from "lucide-react";

export default function AllPricing() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get unique categories
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filter products
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Get category display names
  const categoryNames: { [key: string]: string } = {
    all: "All Items",
    pizza_regular: "Pizza Regular",
    pizza_special: "Pizza Special",
    burgers: "Burgers",
    rolls_wraps: "Rolls & Wraps",
    bbq: "BBQ",
    fries_nuggets: "Fries & Nuggets",
    wings: "Wings",
    pasta: "Pasta",
    sandwich: "Sandwich",
  };

  return (
    <section className="py-20 bg-linear-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#FF7F11] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Full Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#280905] mt-3 mb-4">
            All Items & Pricing
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse our complete menu with all items and affordable prices
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-[#E6501B]"
              }`}
            >
              {categoryNames[category] || category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <MenuCard
              key={product.id}
              id={product.id}
              name={product.name}
              category={product.category}
              price={product.price}
              variants={product.variants}
              image={product.image}
              description={product.description}
              featured={product.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
