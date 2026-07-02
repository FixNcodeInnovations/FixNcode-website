import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import KeyCapabilities from "./Components/KeyCapabilities";
import ServicesShowcase from "./Components/ServicesShowcase";
import AboutSection from "./Components/AboutSection";
import TestimonialSection from "./Components/TestimonialSection";
import StatsSection from "./Components/StatsSection";
import ProjectsSection from "./Components/ProjectsSection";
import TeamSection from "./Components/TeamSection";
import FAQSection from "./Components/FAQSection";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <KeyCapabilities />
      <ServicesShowcase />
      <AboutSection />
      <TestimonialSection />
      <StatsSection />
      <ProjectsSection />
      <TeamSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </>
  );
}
