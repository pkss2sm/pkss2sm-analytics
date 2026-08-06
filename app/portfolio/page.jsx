import Link from 'next/link';

export default function PortfolioPage() {
  const projects = [
    {
      title: "Economic Input-Output & Hawkins-Simon Model",
      category: "Mathematical Economics & Statistics",
      description: "Advanced matrix-based economic modeling to evaluate inter-industry structural interdependence and viability conditions under strict analytical constraints.",
      techStack: ["Python", "NumPy", "Matrix Algebra", "Statistical Analysis"],
      status: "Completed"
    },
    {
      title: "Predictive Sales & Market Momentum Engine",
      category: "Machine Learning & Forecasting",
      description: "Automated regression pipeline built to forecast regional product demand, identifying market momentum shifts using real-time telemetry inputs.",
      techStack: ["Scikit-Learn", "Pandas", "Next.js", "Tailwind CSS"],
      status: "Live"
    },
    {
      title: "Semantic Context Extraction Dashboard",
      category: "NLP & Data Architecture",
      description: "A centralized intelligence hub designed to ingest unstructured customer feedback and isolate high-value operational semantic insights.",
      techStack: ["Node.js", "Machine Learning", "NLP", "Data Pipeline"],
      status: "In Progress"
    },
    {
      title: "Precision Baseline Metrics & SPSS Automation",
      category: "Statistical Research & Analysis",
      description: "Comprehensive multivariate statistical distribution evaluation and automated baseline metric isolation for rigorous academic and corporate research.",
      techStack: ["IBM SPSS", "Statistics", "Data Analytics"],
      status: "Completed"
    },
    {
      title: "Real-Time Customer Churn Predictor",
      category: "Machine Learning",
      description: "Classification model trained to detect customer churn patterns early, helping subscription businesses retain high-value users proactively.",
      techStack: ["Python", "XGBoost", "FastAPI", "Pandas"],
      status: "Live"
    },
    {
      title: "Financial Portfolio Optimization System",
      category: "Quantitative Finance",
      description: "Algorithmic asset allocation platform using modern portfolio theory to maximize risk-adjusted returns across multiple global markets.",
      techStack: ["Python", "SciPy", "Pandas", "Streamlit"],
      status: "Completed"
    },
    {
      title: "Automated Sentiment Analysis Pipeline",
      category: "Natural Language Processing",
      description: "Large-scale text mining system that tracks brand sentiment across social media platforms and summarizes public perception trends.",
      techStack: ["Transformers", "Hugging Face", "Python", "MongoDB"],
      status: "Completed"
    },
    {
      title: "Supply Chain Bottleneck Identifier",
      category: "Operations Research",
      description: "Network flow optimization tool designed to diagnose logistics delays and recommend optimal inventory routing dynamically.",
      techStack: ["NetworkX", "Python", "Data Visualization", "SQL"],
      status: "In Progress"
    },
    {
      title: "Enterprise BI & Executive Dashboard",
      category: "Data Visualization",
      description: "Interactive executive reporting suite consolidating multi-source financial and marketing metrics into real-time visual insights.",
      techStack: ["Next.js", "Tailwind CSS", "Recharts", "PostgreSQL"],
      status: "Live"
    },
    {
      title: "AI-Powered Code Assistant Integration",
      category: "Developer Tools",
      description: "Custom configuration and workflow automation suite leveraging deep context generation to accelerate enterprise software delivery.",
      techStack: ["GitHub Copilot", "TypeScript", "Next.js", "API Integration"],
      status: "Completed"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0d0706] text-zinc-300 px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Our Portfolio & <span className="text-[#00b074]">Projects</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg">
            Explore our advanced data science frameworks, statistical research models, and high-impact <span className="text-white font-medium">PKSS2SM</span> implementations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-zinc-900/60 p-8 rounded-3xl border border-white/10 hover:border-[#00b074]/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#00b074]/10 text-[#00b074] border border-[#00b074]/20">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-zinc-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                    {project.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-[#00b074] transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="text-xs font-medium bg-black/40 text-zinc-300 px-3 py-1 rounded-lg border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <Link 
                  href="/contact" 
                  className="text-xs font-semibold text-[#00b074] hover:text-emerald-300 flex items-center gap-1 transition"
                >
                  Discuss Similar Project ➔
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-900/90 to-black p-8 md:p-12 rounded-3xl border border-white/10 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#00b074]/5 pointer-events-none"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-white relative z-10">
            Have a Custom Project in Mind?
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm relative z-10">
            Let's collaborate to build data-intensive architectures and machine learning solutions tailored to your specific needs.
          </p>
          <div className="relative z-10 pt-2">
            <Link
              href="/contact"
              className="inline-block bg-[#00b074] hover:bg-[#009663] text-white font-semibold px-8 py-3 rounded-xl shadow-lg shadow-[#00b074]/30 transition transform hover:scale-105"
            >
              Start a Conversation
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}