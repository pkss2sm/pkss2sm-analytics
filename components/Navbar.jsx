'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-950/60 bg-[#0d0407]/95 backdrop-blur-md">
      {/* Hidden checkbox for reliable mobile toggle */}
      <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />

      {/* Full Width Bar for Laptop & Mobile */}
      <div className="w-full px-6 md:px-12 py-4 flex justify-between items-center relative z-20">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3.5">
          <div className="h-10 px-3 rounded-xl bg-gradient-to-br from-rose-600/40 to-red-600/30 border border-rose-500/50 flex items-center gap-2 shadow-lg shadow-rose-950/60 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-rose-500/10 group-hover:bg-rose-500/20 transition" />
            <svg className="w-4 h-4 text-rose-400 relative z-10 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
            </svg>
            <span className="text-xs font-extrabold tracking-wider text-rose-100 relative z-10 font-mono">
              PKSS
            </span>
          </div>

          <div className="text-xl font-bold tracking-wider text-rose-50">
            PKSS2SM<span className="text-rose-500 animate-pulse">.</span>
          </div>
        </div>

        {/* Desktop Navigation Links (Full Width View for Laptops/Tablets) */}
        <nav className="hidden md:flex gap-10 text-sm font-medium text-rose-200/70">
          <Link href="/" className="hover:text-rose-400 transition">Home</Link>
          <Link href="/services" className="hover:text-rose-400 transition">Services</Link>
          <Link href="/portfolio" className="hover:text-rose-400 transition">Portfolio</Link>
          <Link href="/contact" className="hover:text-rose-400 transition">Contact</Link>
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden md:block">
          <Link href="/contact" className="bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg shadow-rose-950/50">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle Button (Visible only on mobile/small screen) */}
        <div className="md:hidden flex items-center">
          <label
            htmlFor="mobile-menu-toggle"
            className="text-rose-200 hover:text-rose-400 p-2.5 rounded-xl bg-rose-950/40 border border-rose-900/55 flex items-center justify-center cursor-pointer select-none active:scale-95 transition"
          >
            {/* Hamburger Icon */}
            <svg className="w-6 h-6 block peer-checked:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            {/* Close Icon (Shows when checked) */}
            <svg className="w-6 h-6 hidden peer-checked:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </label>
        </div>
      </div>

      {/* Mobile Push-Down Dropdown Menu */}
      <div className="max-h-0 overflow-hidden peer-checked:max-h-[500px] transition-all duration-300 ease-in-out md:hidden w-full bg-[#0d0407] border-t border-rose-950/80 px-6">
        <div className="flex flex-col gap-3 py-6">
          <Link
            href="/"
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Portfolio
          </Link>
          <Link
            href="/contact"
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Contact
          </Link>
          <div className="pt-2">
            <Link
              href="/contact"
              className="block text-center bg-gradient-to-r from-rose-600 to-red-600 text-white px-4 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-rose-950/50"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}