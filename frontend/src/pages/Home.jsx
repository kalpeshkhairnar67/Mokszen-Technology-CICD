import Hero from "../components/home/Hero";
import ClientLogos from "../components/home/ClientLogos";
import CompanyHighlights from "../components/home/CompanyHighlights";
import ServicesPreview from "../components/home/ServicesPreview";
import ProductsPreview from "../components/home/ProductsPreview";
import Industries from "../components/home/Industries";
import TechStack from "../components/home/TechStack";
// import TechPartner from "../components/home/TechPartner";
import Stats from "../components/home/Stats";
import Testimonials from "../components/home/Testimonials";
import Insights from "../components/home/Insights";
import ContactCTA from "../components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Stats />
      <CompanyHighlights />
      <ServicesPreview />
      <ProductsPreview />
      <Industries />
      <TechStack />
      {/* <TechPartner /> */}
      <Testimonials />
      <Insights />
      <ContactCTA />
    </>
  );
}
