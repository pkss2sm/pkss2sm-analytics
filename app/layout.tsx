import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar"; // নেভবার ইমপোর্ট করুন
import Footer from "@/components/Footer"; // ফুটার থাকলে এটিও রাখতে পারেন
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PKSS2SM Analytics",
  description: "Next-Gen Data Analytics & Strategy",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning={true}>
      <body className="min-h-full flex flex-col bg-[#0d0706] text-zinc-100" suppressHydrationWarning={true}>
        
        {/* নেভবার এখানে যুক্ত করলে সব পেজে (Home, Docs, Services) স্থায়ীভাবে থাকবে */}
        <Navbar />

        {/* মূল পেজের কনটেন্ট */}
        <main className="flex-grow">{children}</main>

        {/* ফুটার (যদি থাকে) */}
        <Footer />

      </body>
    </html>
  );
}