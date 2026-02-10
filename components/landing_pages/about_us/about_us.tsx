import Image from "next/image";
import Link from "next/link";
import { Flame, Leaf, Star, Users, Truck, ChefHat } from "lucide-react";

import heroImg from "../../../assets/images/hero/resturant.png";
import burgerImg from "../../../assets/images/burger/b1.png";
import friesImg from "../../../assets/images/fries/fries1.png";

export default function AboutUs() {
  const values = [
    {
      icon: <ChefHat className="w-7 h-7" />,
      title: "Crafted Fresh",
      desc: "Every order is prepared fresh with bold flavors and top-quality ingredients.",
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Lightning Fast",
      desc: "Hot, delicious meals delivered quickly without compromising on quality.",
    },
    {
      icon: <Leaf className="w-7 h-7" />,
      title: "Quality First",
      desc: "We source premium ingredients to keep every bite consistent and flavorful.",
    },
  ];

  const stats = [
    { label: "Happy Customers", value: "25K+" },
    { label: "Daily Orders", value: "1.8K" },
    { label: "Menu Items", value: "60+" },
    { label: "Delivery Time", value: "30 Min" },
  ];

  return (
    <section className="bg-linear-to-b from-white via-orange-50 to-white">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF7F11]/20"></div>
        <div className="absolute top-16 -left-16 h-64 w-64 rounded-full bg-[#E6501B]/10"></div>

        <div className="container mx-auto px-4 max-w-7xl py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7F11] uppercase tracking-wider mt-4">
                <Flame className="w-4 h-4" />
                About BiteCraft
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-[#280905] leading-tight">
                A Modern Fast Food Experience
                <span className="text-[#E6501B]"> Crafted With Passion</span>
              </h1>
              <p className="text-gray-700 text-lg">
                BiteCraft is a bold fast-food brand built on taste, speed, and
                consistency. We blend premium ingredients with modern flavors to
                deliver meals that feel exciting, fresh, and unforgettable.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#E6501B] text-white font-bold hover:bg-[#C3110C] transition-all duration-300 shadow-lg cursor-pointer"
                >
                  Explore Menu
                </Link>
                <Link
                  href="/contact_us"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-[#E6501B] text-[#E6501B] font-bold hover:bg-[#E6501B] hover:text-white transition-all duration-300 cursor-pointer"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#FF7F11]/30 rounded-2xl rotate-12"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E6501B]/20 rounded-3xl -rotate-12"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={heroImg}
                  alt="BiteCraft food"
                  className="w-full h-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#280905]/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 bg-white/90 rounded-2xl px-4 py-3 shadow-lg">
                  <p className="text-sm font-semibold text-[#280905]">Rated</p>
                  <div className="flex items-center gap-1 text-[#FF7F11] font-bold">
                    <Star className="w-4 h-4 fill-current" /> 4.9/5
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 shadow-lg text-center border border-orange-100"
              >
                <div className="text-3xl font-black text-[#E6501B]">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container mx-auto px-4 max-w-7xl py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative grid grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <Image src={burgerImg} alt="Signature burger" className="w-full h-full object-contain bg-orange-50" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl translate-y-8">
              <Image src={friesImg} alt="Loaded fries" className="w-full h-full object-contain bg-orange-50" />
            </div>
            <div className="absolute -bottom-6 left-6 bg-[#E6501B] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              Since 2020
            </div>
          </div>

          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7F11] uppercase tracking-wider">
              <Users className="w-4 h-4" />
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#280905]">
              Built for Flavor. Designed for Speed.
            </h2>
            <p className="text-gray-700 text-lg">
              We started BiteCraft with a simple mission: make fast food taste
              premium. From our signature burgers to our spicy wings, every item
              is tested, refined, and served with pride. We believe great food
              should be fast, affordable, and memorable.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value) => (
                <div key={value.title} className="bg-white rounded-2xl p-5 shadow-md border border-orange-100">
                  <div className="inline-flex p-3 rounded-xl bg-linear-to-r from-[#E6501B] to-[#FF7F11] text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#280905] mt-4">{value.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 max-w-7xl pb-20">
        <div className="bg-linear-to-r from-[#E6501B] to-[#FF7F11] rounded-3xl p-10 md:p-14 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl md:text-4xl font-black">Ready for your next bite?</h3>
            <p className="text-white/90 mt-2">
              Order now and experience the BiteCraft difference.
            </p>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#E6501B] font-bold hover:bg-orange-50 transition-all duration-300 shadow-lg cursor-pointer"
          >
            Order Now
          </Link>
        </div>
      </div>
    </section>
  );
}
