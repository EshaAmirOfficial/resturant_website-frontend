import Link from "next/link";
import { Truck, Award, DollarSign, Heart, Clock, Shield } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast Delivery",
      description: "Get your food delivered hot and fresh within 30 minutes or it's free!",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Premium Quality",
      description: "Fresh ingredients and authentic recipes for the best taste experience",
      color: "from-green-500 to-green-600",
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: "Affordable Prices",
      description: "Delicious food that doesn't break the bank. Great value for money!",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Made with Love",
      description: "Every dish is prepared with care, passion, and attention to detail",
      color: "from-red-500 to-pink-600",
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "Open Late",
      description: "Craving at midnight? We're open when you need us most!",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Hygiene Certified",
      description: "Maintaining highest standards of cleanliness and food safety",
      color: "from-teal-500 to-teal-600",
    },
  ];

  return (
    <section className="py-20 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#FF7F11] font-semibold text-sm uppercase tracking-wider">
            Our Promise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#280905] mt-3 mb-4">
            Why Choose BiteCraft?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're not just about food - we're about creating memorable experiences
            with every bite
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon */}
              <div
                className={`inline-flex p-4 rounded-2xl bg-linear-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#280905] mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-linear-to-r from-[#E6501B] to-[#FF7F11] rounded-3xl p-12 shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience BiteCraft?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us for their daily food cravings
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-[#E6501B] font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer">
                Order Now
              </button>              
              <Link
                href="/menu"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-[#E6501B] transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
              >
                View Menu
              </Link>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
