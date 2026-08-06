export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-[#0d0706] text-zinc-300 px-6 py-12">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="border-b border-white/10 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            PKSS2SM <span className="text-[#00b074]">Documentation</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-400 max-w-3xl">
            Precision Kinetics Semantic Synthesis to Strategic Management — Comprehensive framework architecture, core mechanics, and integration guide.
          </p>
        </div>

        {/* 1. Introduction Section (The Framework) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            1. Framework Introduction & Core Definition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">Precision</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> Capturing exact metrics and tracking baseline metrics without margin for error.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> We meticulously track and isolate your business data to identify exact problem areas.</p>
            </div>

            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">Kinetics</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> Analyzing the changing movement, momentum, and operational flow of the business.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> We monitor real-time market shifts and internal workflow dynamics to understand how your business moves.</p>
            </div>

            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">Semantic</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> Extracting the deep meaning and underlying context hidden within data.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> We look past surface numbers to uncover the real story behind customer behavior and operational bottlenecks.</p>
            </div>

            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">Synthesis</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> Unifying and combining fragmented information into a cohesive format.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> We merge raw, unstructured data points into a clear, unified intelligence hub.</p>
            </div>

            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">To (The Bridge)</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> The bridge and transition phase.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> Transforming diagnosis and deep insights directly into actionable execution.</p>
            </div>

            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-[#00b074]">Strategic & Management</h3>
              <p className="text-sm mt-2 text-zinc-400"><strong>Definition:</strong> Designing high-impact planning & execution oversight.</p>
              <p className="text-sm mt-1 text-zinc-300"><strong>Action:</strong> We formulate custom roadmaps and deploy final solutions into your ecosystem for sustainable growth.</p>
            </div>

          </div>
        </section>

        {/* 2. Architecture Workflow Diagram */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            2. Architecture Workflow
          </h2>
          <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10 text-zinc-300">
            <p>Data Pipeline: <code className="text-[#00b074] bg-black/40 px-2 py-1 rounded">Raw Data</code> ➔ <code className="text-[#00b074] bg-black/40 px-2 py-1 rounded">Precision Filtering</code> ➔ <code className="text-[#00b074] bg-black/40 px-2 py-1 rounded">Kinetics & Semantic Analysis</code> ➔ <code className="text-[#00b074] bg-black/40 px-2 py-1 rounded">Synthesis Hub</code> ➔ <code className="text-[#00b074] bg-black/40 px-2 py-1 rounded">Strategic Management Deployment</code></p>
          </div>
        </section>

        {/* 3. Core Tech Stack */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            3. Core Technologies & Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5 text-center">
              <span className="font-semibold text-white">Next.js 16</span>
              <p className="text-xs text-zinc-400 mt-1">Frontend Framework</p>
            </div>
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5 text-center">
              <span className="font-semibold text-white">Python & ML</span>
              <p className="text-xs text-zinc-400 mt-1">Predictive Analytics</p>
            </div>
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5 text-center">
              <span className="font-semibold text-white">Tailwind CSS</span>
              <p className="text-xs text-zinc-400 mt-1">Styling & UI</p>
            </div>
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5 text-center">
              <span className="font-semibold text-white">SPSS & Stats</span>
              <p className="text-xs text-zinc-400 mt-1">Statistical Models</p>
            </div>
          </div>
        </section>

        {/* 4. Code Snippets & Integration */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            4. Code Snippets & Integration
          </h2>
          <div className="bg-black/80 p-5 rounded-2xl border border-white/10 font-mono text-sm text-emerald-400 overflow-x-auto">
            <pre>{`// Example: Initializing PKSS2SM Analytics pipeline
import { PKSS2SMEngine } from '@pkss2sm/analytics';

const analytics = new PKSS2SMEngine({
  mode: 'precision-kinetics',
  threshold: 0.98
});

async function runModel() {
  const insights = await analytics.synthesizeData();
  console.log("Strategic Roadmap Deployed:", insights);
}
runModel();`}</pre>
          </div>
        </section>

        {/* 5. Real-World Use Cases */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            5. Implementation Use Cases
          </h2>
          <div className="bg-zinc-900/60 p-6 rounded-2xl border border-white/10 space-y-3">
            <h3 className="font-semibold text-white">Operational Bottleneck Resolution</h3>
            <p className="text-sm text-zinc-400">
              By applying the Kinetics and Semantic layers, businesses can track real-time workflow shifts, successfully converting raw telemetry data into unified strategic management goals.
            </p>
          </div>
        </section>

        {/* 6. FAQ & Support */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white border-l-4 border-[#00b074] pl-3">
            6. FAQ & Support
          </h2>
          <div className="space-y-3">
            <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/10">
              <h4 className="font-semibold text-white text-sm">How do I get access to custom ML modules?</h4>
              <p className="text-xs text-zinc-400 mt-1">You can request integration access through the contact page or via your user dashboard.</p>
            </div>
            <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5">
              <p className="text-xs text-zinc-500">Need direct support? Contact us at support@pkss2sm-analytics.com</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}