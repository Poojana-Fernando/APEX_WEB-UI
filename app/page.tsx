import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import NewCars from "@/components/NewCars";
import SpareParts from "@/components/SpareParts";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import UsedCars from "@/components/UsedCars";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <StatsBar />
        <NewCars />
        <UsedCars />
        <SpareParts />
        <WhyUs />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
