import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import RoofTypes from "@/components/RoofTypes";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import QuoteForm from "@/components/QuoteForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <RoofTypes />
        <WhyUs />
        <Process />
        <Testimonials />
        <QuoteForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
