import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";


import ReservationSection from "@/components/ReservationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <ReservationSection />
      <ContactSection />
      <Footer />

    </main>
  );
}
