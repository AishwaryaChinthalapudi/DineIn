
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Menu",
    description: "Explore our diverse menu featuring house specials, signature rolls, fresh sashimi, ramen, and authentic Japanese entrees.",
    openGraph: {
        title: "Menu | Kimura Sushi",
        description: "Explore our diverse menu featuring house specials, signature rolls, and authentic Japanese entrees.",
        url: "https://kimura-web.vercel.app/menu",
    },
};

export default function MenuLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
