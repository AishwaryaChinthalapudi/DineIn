import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Reservations",
    description: "Book your table at Kimura Sushi. Experience authentic Japanese dining with our easy online reservation system.",
    openGraph: {
        title: "Reservations | Kimura Sushi",
        description: "Book your table at Kimura Sushi. Secure your spot for an unforgettable dining experience.",
        url: "https://kimura-web.vercel.app/reservations",
    },
};


import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationSection from "@/components/ReservationSection";

export default function ReservationsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <div className="flex-grow pt-24">
                <ReservationSection />
            </div>
            <Footer />
        </main>
    );
}
