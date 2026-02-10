import HeroSection from '@/components/landing_pages/home/hero_section';
import FeaturedItems from '@/components/landing_pages/home/featured_items';
import PopularDeals from '@/components/landing_pages/home/popular_deals';
import WhyChooseUs from '@/components/landing_pages/home/why_choose_us';
import BackToTop from '@/components/shared/back_to_top';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Items Section */}
      <FeaturedItems />

      {/* Popular Deals Section */}
      <PopularDeals />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      <BackToTop />
    </div>
  );
}
