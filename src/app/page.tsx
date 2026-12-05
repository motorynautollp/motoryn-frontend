import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SearchSection from "@/components/SearchSection";
import Categories from "@/components/Categories";
import FeaturedVehicles from "@/components/FeaturedVehicles";
import WhyChoose from "@/components/WhyChoose";
import SellSection from "@/components/SellSection";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SearchSection />
        <Categories />
        <FeaturedVehicles />
        <WhyChoose />
        <SellSection />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
