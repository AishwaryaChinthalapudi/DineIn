import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Hero() {
    return (
        <div className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-sushi.png"
                    alt="Exquisite Sushi Platter"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <h2 className="text-primary text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    Authentic Japanese Cuisine
                </h2>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
                    Experience the Art of <span className="text-primary italic">Sushi</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                    Immerse yourself in a modern minimalist dining experience where tradition meets innovation in the heart of Chicago.
                </p>
                {/* Buttons removed as per request */}
            </div>
        </div>
    );
}
