import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative bg-zinc-950 text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
            {/* Background Gradient Element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center text-center">
                    {/* Brand Section */}
                    <Link href="/" className="group mb-8">
                        <h2 className="font-serif text-5xl text-white font-bold tracking-widest group-hover:text-primary transition-colors duration-500">
                            KIMURA
                        </h2>
                    </Link>

                    <p className="text-gray-400 leading-relaxed text-sm max-w-md mb-10 font-light">
                        Experience the authentic taste of Japan in a modern, elegant setting. Where tradition meets culinary innovation.
                    </p>

                    {/* Decorative Separator */}
                    <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-12" />

                    {/* Explore Links */}
                    <ul className="flex flex-wrap justify-center items-center gap-12 mb-8">
                        {[
                            { name: 'Home', href: '/' },
                            { name: 'Menu', href: '/menu' },
                            { name: 'Reservations', href: '/reservations' }
                        ].map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="relative text-sm font-medium tracking-[0.2em] uppercase text-gray-300 hover:text-white transition-colors py-2 group"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-xs tracking-wider uppercase">
                    <p>© {new Date().getFullYear()} Kimura Sushi. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
