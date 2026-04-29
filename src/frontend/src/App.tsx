import Layout from "./components/Layout";
import ContactSection from "./pages/ContactSection";
import GallerySection from "./pages/GallerySection";
import HeroSection from "./pages/HeroSection";
import ReviewsSection from "./pages/ReviewsSection";
import ServicesSection from "./pages/ServicesSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <ReviewsSection />
      <ContactSection />
    </Layout>
  );
}
