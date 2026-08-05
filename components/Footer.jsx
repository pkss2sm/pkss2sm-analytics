import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-[#020617] text-slate-400 pt-16 pb-8 border-t border-slate-800/60 overflow-hidden">
      
      {/* Background Subtle Glow & Tech Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf805_1px,transparent_1px),linear-gradient(to_bottom,#38bdf805_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Grid with Equal Spacing & Justify Between */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 justify-between gap-8 lg:gap-16 mb-12">
        
        {/* Column 1: Brand & Contact Info */}
        <div className="flex flex-col">
          <div className="text-xl font-bold tracking-wider text-white mb-4">
            PKSS2SM<span className="text-cyan-400">.</span> Analytics
          </div>
          <p className="text-sm text-slate-400 leading-relaxed mb-4 whitespace-nowrap">
            Precision Kinetics Semantic Synthesis to Strategic Management.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Transforming complex data into actionable growth.
          </p>
          <div className="text-xs text-slate-400 space-y-1.5">
            <p>Support: <span className="text-cyan-400">pkss2sm@gmail.com</span></p>
            <p>Available: 10:00 AM to 07:00 PM</p>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col md:items-start lg:pl-8">
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-cyan-400 transition">Home</Link></li>
            <li><Link href="/services" className="hover:text-cyan-400 transition">Services</Link></li>
            <li><Link href="/portfolio" className="hover:text-cyan-400 transition">Portfolio</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-400 transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Follow Us & Secured Info */}
        <div className="flex flex-col md:items-start">
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Follow Us</h3>
          <div className="flex gap-4 mb-6">
            <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:border-cyan-500 hover:text-white transition">f</a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:border-cyan-500 hover:text-white transition">in</a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:border-cyan-500 hover:text-white transition">ld</a>
            <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-cyan-600 hover:border-cyan-500 hover:text-white transition">Yt</a>
          </div>
          <p className="text-xs text-slate-300">Secure & Encrypted Data Architecture</p>
        </div>

      </div>

      {/* Bottom Copyright & Payment Badges Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
        <div>
          <p>©PKSS2SM Analytics 2026. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap opacity-80">
          <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">SSL SECURE</span>
          <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">VISA</span>
          <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">MASTERCARD</span>
          <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">BKASH</span>
          <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">NAGAD</span>
        </div>
      </div>

    </footer>
  );
}