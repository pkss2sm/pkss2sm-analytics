import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingMetrics from '@/components/FloatingMetrics';

export default function Home() {
  return (
    // Background made deeper/darker: from #100909 to #080404
    <main className="relative bg-[#080404] text-amber-50 min-h-screen flex flex-col overflow-hidden">
      
      {/* 1. Data Grid & Matrix Background Pattern */}
      {/* Grid lines made darker (increased opacity/hex weight) and slightly thicker (1.5px or custom accent) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f9731618_1.5px,transparent_1.5px),linear-gradient(to_bottom,#f9731618_1.5px,transparent_1.5px)] bg-[size:3rem_3rem] pointer-events-none z-0" />

      {/* 2. Neural Network / ML Floating Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/15 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/5 w-[350px] h-[350px] bg-amber-600/15 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] bg-red-950/30 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* 3. Random Periodic Floating ML & Statistics Graphics */}
      <FloatingMetrics />

      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 bg-orange-950/80 border border-orange-700/50 text-orange-300 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 shadow-lg shadow-orange-950/50 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
          Data Analytics & Machine Intelligence
        </div>
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-amber-50 to-amber-400 bg-clip-text text-transparent">
          PKSS2SM Analytics
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-amber-200/90 font-medium mb-6 max-w-2xl">
          Precision Kinetics Semantic Synthesis to Strategic Management
        </p>
        
        {/* Description */}
        <p className="text-stone-300 max-w-xl mb-10 text-sm md:text-base leading-relaxed">
          Transforming complex data architectures, statistical distributions, and raw machine learning metrics into powerful, actionable business intelligence.
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="/services" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3.5 rounded-xl font-semibold shadow-xl shadow-orange-900/40 transition-all transform hover:-translate-y-0.5">
            Explore Analytics
          </a>
          <a href="/contact" className="bg-stone-950/80 hover:bg-stone-800 border border-stone-700/80 text-stone-300 px-8 py-3.5 rounded-xl font-semibold backdrop-blur-sm transition-all hover:border-amber-500/40">
            Let's Talk
          </a>
        </div>
      </section>

      {/* Bottom Data Wave Graphic Accent */}
      <div className="relative w-full h-16 bg-gradient-to-t from-orange-950/20 to-transparent pointer-events-none flex items-end justify-center z-10">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
      </div>

      {/* Footer Integration */}
      <Footer />

    </main>
  );
}