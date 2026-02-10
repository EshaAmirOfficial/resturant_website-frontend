"use client";

import DealCard from "../../shared/deal_card";
import { deals } from "../../../assets/static_file/deals";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function AllDeals() {
  return (
    <section className="py-20 bg-linear-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#FF7F11] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            All Deals
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#280905] mt-3 mb-4">
            Unbeatable Offers
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Check out all our amazing deals! Save big on your favorite combos
          </p>
        </div>

        {/* All Deals Grid - Full Width */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
          {deals.map((deal) => (
            <DealCard
              key={deal.id}
              id={deal.id}
              name={deal.name}
              description={deal.description}
              originalPrice={deal.originalPrice}
              discountedPrice={deal.discountedPrice}
              discount={deal.discount}
              image={deal.image}
              popular={deal.popular}
              items={deal.items}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-lg mb-6">
            Ready to grab your favorite deal?
          </p>
          <Link
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white font-bold hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            Order Now
          </Link>
        </div>
      </div>
    </section>
  );
}
