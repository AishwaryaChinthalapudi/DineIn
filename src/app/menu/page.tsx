"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { MENU_ITEMS } from "@/lib/menuData";
import { useCart } from "@/context/CartContext";

const CATEGORY_NAMES: Record<string, string> = {
    houseSpecial: "House Specials",
    signature: "Signature Rolls",
    classicRolls: "Classic Roll",
    nigiriAndSashimi: "Nigiri & Sashimi",
    bowlsAndRice: "Sushi Bowls & Fried Rice",
    buns: "House Mini Buns",
    appetizers: "Hot Appetizers",
    platters: "Sushi Platter & Tray",
    coldAppetizers: "Cold Appetizers",
    ramen: "House Ramen",
};

export default function MenuPage() {
    const { addToCart } = useCart();
    return (
        <main className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <div className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">Our Menu</h2>
                    <h1 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-6">A Taste of Perfection</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg font-light">
                        Discover our carefully curated selection of signature rolls, fresh sashimi, and authentic kitchen entrees.
                    </p>
                </div>

                <div className="space-y-20">
                    {Object.entries(MENU_ITEMS).map(([categoryKey, items]) => {
                        if (items.length === 0) return null;

                        const title = CATEGORY_NAMES[categoryKey] || categoryKey;

                        return (
                            <section key={categoryKey} id={categoryKey} className="scroll-mt-28">
                                <div className="flex items-center gap-6 mb-10">
                                    <h2 className="text-3xl font-serif font-medium text-foreground min-w-fit">{title}</h2>
                                    <div className="h-px bg-border/60 flex-grow" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-x-12 gap-y-8">
                                    {items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="group relative p-4 -mx-4 rounded-lg transition-all duration-300 hover:bg-zinc-800/50"
                                        >
                                            <div className="flex justify-between items-baseline gap-4 mb-2">
                                                <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300 font-serif tracking-wide">{item.title}</h3>
                                                <div className="relative min-w-[100px] text-right">
                                                    <span className="font-medium text-primary whitespace-nowrap text-lg transition-opacity duration-300 group-hover:opacity-0">{item.price}</span>
                                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                addToCart({ id: item.id, title: item.title, price: item.price });
                                                            }}
                                                            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-white transition-colors whitespace-nowrap bg-primary/10 hover:bg-primary px-3 py-1.5 rounded-full"
                                                        >
                                                            + Add
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            {item.description && (
                                                <p className="text-muted-foreground text-sm leading-relaxed font-light mb-3 italic">
                                                    {item.description}
                                                </p>
                                            )}

                                            <div className="flex flex-wrap gap-2">
                                                {item.tags.map((tag) => (
                                                    <span key={tag} className="text-[10px] uppercase tracking-wider text-muted-foreground/70 border border-border/50 px-2 py-0.5 rounded-full">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
            <Footer />
        </main>
    );
}
