"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { totalItems, setIsCartOpen } = useCart();

    return (
        <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40 transition-all duration-300">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-24">

                    {/* LEFT: Logo */}
                    <div className="flex-shrink-0 z-20 relative">
                        <Link href="/" className="font-serif text-3xl text-primary font-bold tracking-widest hover:opacity-80 transition-opacity">
                            KIMURA
                        </Link>
                    </div>

                    {/* CENTER: Navigation Links (Desktop) */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center space-x-12">
                        <Link
                            href="/menu"
                            className="text-sm font-medium tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors uppercase"
                        >
                            Menu
                        </Link>
                        <Link
                            href="/#contact"
                            className="text-sm font-medium tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors uppercase"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* RIGHT: Actions (Desktop) */}
                    <div className="hidden md:flex items-center space-x-6 z-20">
                        <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-medium px-6 rounded-full h-10 transition-all hover:scale-105">
                            <Link href="/menu">
                                Order Online
                            </Link>
                        </Button>

                        <Button asChild className="bg-primary text-primary-foreground hover:bg-white/90 font-medium px-8 rounded-full h-10 shadow-lg shadow-primary/20 transition-all hover:scale-105">
                            <Link href="/#reservations">
                                Book a Table
                            </Link>
                        </Button>

                        <div
                            className="relative cursor-pointer hover:text-primary transition-colors text-foreground/80 p-2"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center ring-2 ring-background">
                                    {totalItems}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* MOBILE: Toggle & Cart */}
                    <div className="flex md:hidden items-center space-x-4 z-20">
                        <div
                            className="relative cursor-pointer hover:text-primary transition-colors text-foreground/80 p-1"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </div>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/40 animate-in slide-in-from-top-4 duration-300">
                    <div className="px-4 pt-4 pb-6 space-y-4">
                        <Link
                            href="/menu"
                            className="block text-lg font-serif font-medium text-foreground hover:text-primary transition-colors text-center py-2 border-b border-border/20"
                            onClick={() => setIsOpen(false)}
                        >
                            Menu
                        </Link>
                        <Link
                            href="/#contact"
                            className="block text-lg font-serif font-medium text-foreground hover:text-primary transition-colors text-center py-2 border-b border-border/20"
                            onClick={() => setIsOpen(false)}
                        >
                            Contact
                        </Link>
                        <div className="pt-4 flex flex-col gap-3">
                            <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white h-12">
                                <Link href="/menu" onClick={() => setIsOpen(false)}>
                                    Order Online
                                </Link>
                            </Button>
                            <Button asChild className="w-full bg-primary text-primary-foreground h-12">
                                <Link href="/#reservations" onClick={() => setIsOpen(false)}>
                                    Book a Table
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
