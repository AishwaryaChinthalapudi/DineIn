"use client";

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
