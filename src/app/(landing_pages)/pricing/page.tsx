import AllDeals from "@/components/landing_pages/deals/all_deals";

export default function PricingPage() {
  return (
    <div className="pt-28">
      {/* Header Section */}
      <section className="py-12 bg-gradient-to-r from-[#E6501B] to-[#FF7F11] text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Deals & Pricing
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Get the best value for your money
          </p>
        </div>
      </section>

      {/* All Deals Section */}
      <AllDeals />
    </div>
  );
}