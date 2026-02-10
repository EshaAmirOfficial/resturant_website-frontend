"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { ShoppingCart, Star } from "lucide-react";
import { useState } from "react";

interface ProductVariant {
  size: string;
  price: number;
}

interface MenuCardProps {
  id: string;
  name: string;
  category: string;
  price?: number;
  variants?: ProductVariant[];
  image: string | StaticImageData;
  description?: string;
  featured?: boolean;
}

export default function MenuCard({
  name,
  category,
  price,
  variants,
  image,
  description,
  featured,
}: MenuCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<number>(0);

  const currentPrice = variants ? variants[selectedVariant].price : price || 0;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-linear-to-br from-orange-50 to-orange-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />
        {featured && (
          <div className="absolute top-4 right-4 bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
            <Star className="w-4 h-4 fill-current" />
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <span className="inline-block px-3 py-1 bg-orange-100 text-[#E6501B] text-xs font-semibold rounded-full mb-3 capitalize">
          {category.replace('_', ' ')}
        </span>

        {/* Product Name */}
        <h3 className="text-xl font-bold text-[#280905] mb-2 line-clamp-1">
          {name}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
            {description}
          </p>
        )}

        {/* Size/Variant Options */}
        {variants && variants.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 font-semibold mb-2 uppercase">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2">
              {variants.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedVariant(index)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    selectedVariant === index
                      ? "bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white shadow-md scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 font-medium">Price</span>
            <span className="text-2xl font-bold text-[#E6501B]">
              Rs.{currentPrice}
            </span>
          </div>

          <button className="bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white p-3 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
