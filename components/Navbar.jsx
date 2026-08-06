'use client';
import Link from 'next/link';

export default function Navbar() {
  // মোবাইল মেনু বন্ধ করার ফাংশন
  const closeMobileMenu = () => {
    const checkbox = document.getElementById('mobile-menu-toggle');
    if (checkbox) checkbox.checked = false;
  };

  return (
    <header 
      suppressHydrationWarning={true} 
      className="sticky top-0 z-50 w-full border-b border-rose-950/60 bg-[#0d0407]/95 backdrop-blur-md"
    >
      {/* Hidden checkbox for reliable mobile toggle */}
      <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />

      {/* Full Width Bar for Laptop & Mobile */}
      <div className="w-full px-6 md:px-12 py-4 flex justify-between items-center relative z-20">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          {/* Custom SVG Data/Analytics Node Logo */}
          <div 
            suppressHydrationWarning={true}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600/30 to-red-600/20 border border-rose-500/40 flex items-center justify-center shadow-lg shadow-rose-950/50 backdrop-blur-sm"
          >
            <svg 
              suppressHydrationWarning={true}
              className="w-5 h-5 text-rose-400" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>

          {/* লোগো সেকশন */}
          <Link href="/" onClick={closeMobileMenu} className="flex flex-col group cursor-pointer">
            <div className="flex items-center gap-1 text-2xl font-extrabold tracking-wider">
              <span className="bg-gradient-to-r from-slate-200 via-blue-400 to-slate-400 bg-clip-text text-transparent drop-shadow-sm">
                PKSS
              </span>
              <span className="text-[#ff5722] font-black text-xl px-0.5 animate-pulse">
                2
              </span>
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent drop-shadow-md">
                SM
              </span>
            </div>
            <span className="text-[9px] tracking-[0.2em] text-zinc-400 font-medium uppercase">
              Analytics
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-10 text-sm font-medium text-rose-200/70">
          <Link href="/" className="hover:text-rose-400 transition">Home</Link>
          <Link href="/docs" className="hover:text-rose-400 transition">Documentation</Link>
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

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center">
          <label
            htmlFor="mobile-menu-toggle"
            className="text-rose-200 hover:text-rose-400 p-2.5 rounded-xl bg-rose-950/40 border border-rose-900/55 flex items-center justify-center cursor-pointer select-none active:scale-95 transition"
          >
            <svg 
              suppressHydrationWarning={true}
              className="w-6 h-6 block peer-checked:hidden" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg 
              suppressHydrationWarning={true}
              className="w-6 h-6 hidden peer-checked:block" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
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
            onClick={closeMobileMenu}
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Home
          </Link>
          <Link
            href="/docs"
            onClick={closeMobileMenu}
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Documentation
          </Link>
          <Link
            href="/services"
            onClick={closeMobileMenu}
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            onClick={closeMobileMenu}
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Portfolio
          </Link>
          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="text-rose-200 hover:text-rose-400 text-base font-medium py-2.5 px-2 rounded-lg hover:bg-rose-950/35 transition border-b border-rose-950/30"
          >
            Contact
          </Link>
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={closeMobileMenu}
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