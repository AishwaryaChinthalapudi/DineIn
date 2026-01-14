import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with Kimura Sushi. Find our location, hours, and contact information.",
    openGraph: {
        title: "Contact | Kimura Sushi",
        description: "Visit us at our Chicago location or get in touch for reservations and events.",
        url: "https://kimura-web.vercel.app/contact",
    },
};


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <div className="flex-grow pt-24">
                <ContactSection />
            </div>
            <Footer />
        </main>
    );
}
