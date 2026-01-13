import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-white pt-20 pb-10 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="font-serif text-3xl text-primary font-bold tracking-wider block">
                            KIMURA
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            Experience the authentic taste of Japan in a modern, elegant setting. We bring tradition and innovation together.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif mb-6 text-primary">Explore</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="#menu" className="hover:text-white transition-colors">Menu</Link></li>
                            <li><Link href="#reservations" className="hover:text-white transition-colors">Reservations</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-serif mb-6 text-primary">Contact</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start">
                                <MapPin className="h-5 w-5 mr-3 text-primary shrink-0" />
                                <span>1422 W TAYLOR ST # 1F <br />CHICAGO, IL 60607, United States</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="h-5 w-5 mr-3 text-primary shrink-0" />
                                <span>+1 312-846-6965</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="text-lg font-serif mb-6 text-primary">Hours</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex justify-between">
                                <span>Mon,Wed - Fri</span>
                                <span>11:35 AM - 09:15 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sat - Sun</span>
                                <span>12:00 PM - 09:15 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Kimura Sushi. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
