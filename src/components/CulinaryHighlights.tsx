"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Clock } from "lucide-react";

const highlights = [
    {
        id: 1,
        title: "Artisan Sushi",
        description: "Freshly sourced fish, expertly crafted into edible masterpieces.",
        image: "/featured-sushi.png",
        link: "/menu#signature"
    },
    {
        id: 2,
        title: "Soul-Warming Ramen",
        description: "Rich, creamy tonkotsu broth simmered for 20 hours.",
        image: "/featured-ramen.png",
        link: "/menu#ramen"
    },
    {
        id: 3,
        title: "Modern Ambiance",
        description: "An intimate setting where tradition meets contemporary design.",
        image: "/featured-ambiance.png",
        link: "/reservations"
    }
];

export default function CulinaryHighlights() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">Discover Our Essence</h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-medium text-white mb-8">Culinary Excellence</h3>


                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {highlights.map((item) => (
                        <div key={item.id} className="group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h4 className="text-2xl font-serif text-white mb-3">{item.title}</h4>
                                <p className="text-gray-300 mb-6 font-light leading-relaxed line-clamp-2 md:line-clamp-none">
                                    {item.description}
                                </p>
                                <Button asChild variant="link" className="p-0 text-primary hover:text-white transition-colors group/btn">
                                    <Link href={item.link} className="flex items-center gap-2 uppercase tracking-widest text-xs font-bold">
                                        Discover More <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative mt-24">
                <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full opacity-20" />
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 text-left max-w-5xl mx-auto bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-12 rounded-3xl shadow-2xl">
                    {/* Locations Column */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <MapPin className="w-8 h-8 text-primary" />
                            </div>
                            <h4 className="text-4xl font-serif font-bold text-white tracking-tight">Locations</h4>
                        </div>
                        <div className="h-px bg-gradient-to-r from-primary/50 to-transparent w-full" />

                        <div className="grid grid-cols-1 gap-8">
                            <div className="group">
                                <h5 className="text-xl font-bold text-primary mb-3">Little Italy</h5>
                                <p className="text-sky-100/80 font-light leading-relaxed text-lg group-hover:text-white transition-colors duration-300">
                                    1422 W Taylor St<br />
                                    Chicago, IL 60607
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Hours Column */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Clock className="w-8 h-8 text-primary" />
                            </div>
                            <h4 className="text-4xl font-serif font-bold text-white tracking-tight">Hours</h4>
                        </div>
                        <div className="h-px bg-gradient-to-r from-primary/50 to-transparent w-full" />

                        <div className="grid grid-cols-1 gap-6">
                            <div className="flex justify-between items-center text-sky-100/90 font-light text-lg border-b border-white/5 pb-4 last:border-0 last:pb-0 hover:bg-white/5 p-2 rounded-lg transition-colors">
                                <span className="w-32 font-medium text-primary">Mon,Wed - Fri</span>
                                <span>11:35 AM - 09:15 PM</span>
                            </div>
                            <div className="flex justify-between items-center text-sky-100/90 font-light text-lg hover:bg-white/5 p-2 rounded-lg transition-colors">
                                <span className="w-32 font-medium text-primary">Sat - Sun</span>
                                <span>12:00 PM - 09:15 PM</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}
