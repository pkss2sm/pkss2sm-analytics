import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      title: "Precision Data Architecture",
      description: "Capturing exact baseline metrics and isolating operational data points without margin for error to pinpoint exact bottlenecks.",
      badge: "Precision",
      icon: "🎯"
    },
    {
      title: "Kinetics & Workflow Momentum",
      description: "Analyzing real-time market shifts and internal workflow dynamics to understand operational speed and business momentum.",
      badge: "Kinetics",
      icon: "⚡"
    },
    {
      title: "Semantic Context Extraction",
      description: "Uncovering deep meanings and underlying context hidden within unstructured customer behavior and business telemetry.",
      badge: "Semantic",
      icon: "🔍"
    },
    {
      title: "Unified Synthesis Hub",
      description: "Merging fragmented information and raw data points into a cohesive, centralized intelligence dashboard for seamless oversight.",
      badge: "Synthesis",
      icon: "🧩"
    },
    {
      title: "Strategic Roadmap Engineering",
      description: "Designing long-term, high-impact business planning custom-tailored for sustainable growth and competitive advantage.",
      badge: "Strategic",
      icon: "📈"
    },
    {
      title: "Management & Solution Deployment",
      description: "Executing, overseeing, and controlling final algorithmic solutions directly into your ecosystem with long-term peace of mind.",
      badge: "Management",
      icon: "🛡️"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0706] text-zinc-300 px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Our Professional <span className="text-[#00b074]">Services</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg">
            Empowering modern enterprises through advanced machine learning, predictive analytics, and the end-to-end <span className="text-white font-medium">PKSS2SM</span> framework.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-zinc-900/60 p-8 rounded-2xl border border-white/10 hover:border-[#00b074]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{service.icon}</span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#00b074]/10 text-[#00b074] border border-[#00b074]/20">
                    {service.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#00b074] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5">
                <Link 
                  href="/contact" 
                  className="text-xs font-semibold text-[#00b074] hover:text-emerald-300 flex items-center gap-1 transition"
                >
                  Request Service ➔
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-black p-8 md:p-12 rounded-3xl border border-white/10 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#00b074]/5 pointer-events-none"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-white relative z-10">
            Ready to Transform Your Business Data?
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm relative z-10">
            Let's discuss how our data-driven frameworks and custom predictive analytics solutions can scale your operations.
          </p>
          <div className="relative z-10 pt-2">
            <Link
              href="/contact"
              className="inline-block bg-[#00b074] hover:bg-[#009663] text-white font-semibold px-8 py-3 rounded-xl shadow-lg shadow-[#00b074]/30 transition transform hover:scale-105"
            >
              Get in Touch
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}