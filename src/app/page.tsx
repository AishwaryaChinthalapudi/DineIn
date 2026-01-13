import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import CulinaryHighlights from "@/components/CulinaryHighlights";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <CulinaryHighlights />
      <Footer />
    </main>
  );
}
