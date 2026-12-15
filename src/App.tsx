import { useState } from "react";
import { ServiceCategoryId } from "./data/salonData";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { FeaturedServicesSection } from "./components/FeaturedServicesSection";
import { ServicesPriceListSection } from "./components/ServicesPriceListSection";
import { GallerySection } from "./components/GallerySection";
import { TeamSection } from "./components/TeamSection";
import { WhyChooseUsSection } from "./components/WhyChooseUsSection";
import { LayerStudioSection } from "./components/LayerStudioSection";
import { AppointmentSection } from "./components/AppointmentSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeServiceCategory, setActiveServiceCategory] = useState<ServiceCategoryId | "all">(
    "all"
  );
  const [bookingCategory, setBookingCategory] = useState<ServiceCategoryId | "">("");
  const [bookingServiceId, setBookingServiceId] = useState<string>("");

  const handleEnquireService = (categoryId: ServiceCategoryId, serviceId: string) => {
    setBookingCategory(categoryId);
    setBookingServiceId(serviceId);
    const section = document.getElementById("appointment");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectCategoryFromFooter = (categoryId: ServiceCategoryId) => {
    setActiveServiceCategory(categoryId);
    const section = document.getElementById("services");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F1EA] text-[#292526]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#8B626C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <FeaturedServicesSection onEnquireService={handleEnquireService} />
        <ServicesPriceListSection
          activeCategory={activeServiceCategory}
          onCategoryChange={setActiveServiceCategory}
          onSelectServiceForBooking={handleEnquireService}
        />
        <GallerySection />
        <TeamSection />
        <WhyChooseUsSection />
        <LayerStudioSection />
        <AppointmentSection
          preselectedCategory={bookingCategory}
          preselectedServiceId={bookingServiceId}
        />
        <ContactSection />
      </main>

      <Footer onSelectCategoryFromFooter={handleSelectCategoryFromFooter} />
    </div>
  );
}
