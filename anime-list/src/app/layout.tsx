import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import AppShell from "../components/layout/app-shell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
    title: "Anime List",
    description: "INF 133 Assignment 5: Open-ended web app to browse Anime",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${inter.variable} ${sora.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <AppShell>{children}</AppShell>
            </body>
        </html>
    );
}
