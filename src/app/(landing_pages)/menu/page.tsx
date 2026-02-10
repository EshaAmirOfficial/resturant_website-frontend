import AllPricing from "@/components/landing_pages/pricing/all_pricing";
import BackToTop from "@/components/shared/back_to_top";

export default function MenuPage() {
  return (
    <div className="pt-28">
      {/* Header Section */}
      <section className="py-12 bg-gradient-to-r from-[#E6501B] to-[#FF7F11] text-white">
        <div className="container mx-auto px-4 max-w-7xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Explore our complete menu with all categories 
          </p>
        </div>
      </section>

      {/* Full Menu Section */}
      <AllPricing />

      <BackToTop />
    </div>
  );
}
