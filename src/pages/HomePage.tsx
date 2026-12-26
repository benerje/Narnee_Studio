import { motion } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import DiscountOffers from '../components/home/DiscountOffers';
import CategorySection from '../components/home/CategorySection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import OccasionSection from '../components/home/OccasionSection';
import PersonalizedSection from '../components/home/PersonalizedSection';
import BestSellers from '../components/home/BestSellers';
import NewArrivals from '../components/home/NewArrivals';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import InstagramSection from '../components/home/InstagramSection';
import Newsletter from '../components/home/Newsletter';

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <DiscountOffers />
      <CategorySection />
      <FeaturedProducts />
      <OccasionSection />
      <PersonalizedSection />
      <BestSellers />
      <NewArrivals />
      <WhyChooseUs />
      <Testimonials />
      <InstagramSection />
      <Newsletter />
    </motion.main>
  );
}
