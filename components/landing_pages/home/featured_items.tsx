"use client";

import MenuCard from "../../shared/menu_card";
import { products } from "../../../assets/static_file/products";

export default function FeaturedItems() {
  // Get only 6 featured products for home page
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-20 bg-linear-to-b from-white to-orange-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#FF7F11] font-semibold text-sm uppercase tracking-wider">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#280905] mt-3 mb-4">
            Popular Items
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our most loved dishes, crafted with premium ingredients and
            authentic flavors
          </p>
        </div>

        {/* Products Grid - 6 Featured Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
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
