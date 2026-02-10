import Image from "next/image";
import type { StaticImageData } from "next/image";
import { ShoppingBag, Tag, Flame } from "lucide-react";

interface DealCardProps {
  id: string;
  name: string;
  description: string;
  originalPrice?: number;
  discountedPrice: number;
  discount?: string;
  image: string | StaticImageData;
  popular?: boolean;
  items: string[];
}

export default function DealCard({
  name,
  description,
  originalPrice,
  discountedPrice,
  discount,
  image,
  popular,
  items,
}: DealCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image Container - Larger & Centered */}
      <div className="relative h-80 w-full overflow-hidden bg-linear-to-br from-red-50 to-orange-100 flex items-center justify-center">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-4 left-4 bg-linear-to-r from-red-600 to-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
            <Tag className="w-4 h-4" />
            {discount}
          </div>
        )}

        {/* Popular Badge */}
        {popular && (
          <div className="absolute top-4 right-4 bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white px-3 py-2 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
            <Flame className="w-4 h-4 fill-current" />
            Popular
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Deal Name */}
        <h3 className="text-2xl font-bold text-[#280905] mb-2">
          {name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4">
          {description}
        </p>

        {/* Price Section */}
        <div className="flex items-end justify-between mb-4">
          <div className="flex flex-col">
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through font-medium">
                Rs.{originalPrice}
              </span>
            )}
            <span className="text-3xl font-bold text-[#E6501B]">
              Rs.{discountedPrice}
            </span>
          </div>
          {originalPrice && (
            <div className="text-right">
              <span className="text-xs text-gray-500">You Save</span>
              <p className="text-lg font-bold text-green-600">
                Rs.{originalPrice - discountedPrice}
              </p>
            </div>
          )}
        </div>

        {/* Order Button */}
        <button className="w-full bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
          <ShoppingBag className="w-5 h-5" />
          Order Now
        </button>
      </div>
    </div>
  );
}
