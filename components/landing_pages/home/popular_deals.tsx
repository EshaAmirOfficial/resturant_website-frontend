"use client";

import DealCard from "../../shared/deal_card";
import { deals } from "../../../assets/static_file/deals";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function PopularDeals() {
  // Show only 6 deals (slice from all deals)
  const popularDeals = deals.slice(0, 6);

  return (
    <section className="py-20 bg-linear-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#FF7F11] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Special Offers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#280905] mt-3 mb-4">
            Today's Hot Deals
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Save big on our combo deals! Perfect for families, friends, and food
            lovers
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularDeals.map((deal) => (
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

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/deals">
            <button className="px-8 py-4 bg-white border-2 border-[#E6501B] text-[#E6501B] font-bold rounded-xl hover:bg-[#E6501B] hover:text-white transition-all duration-300 hover:shadow-lg cursor-pointer">
              View All Deals
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
