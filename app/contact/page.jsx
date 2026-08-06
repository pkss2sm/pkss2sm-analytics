'use client';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0d0706] text-zinc-300 px-6 md:px-12 py-16">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Get in <span className="text-[#00b074]">Touch</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg">
            Have a project in mind, need statistical consulting, or want to explore advanced <span className="text-white font-medium">PKSS2SM</span> solutions? Reach out to us.
          </p>
        </div>

        {/* Contact Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Information */}
          <div className="space-y-8 bg-zinc-900/40 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white">Let's Talk Business</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We combine precision data architecture, machine learning models, and strategic management to scale your operations. Send us a message and we'll get back to you shortly.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00b074]/10 border border-[#00b074]/20 flex items-center justify-center text-[#00b074] text-lg shrink-0">
                  📍
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Location</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Chittagong, Bangladesh</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00b074]/10 border border-[#00b074]/20 flex items-center justify-center text-[#00b074] text-lg shrink-0">
                  ✉️
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Email Us</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">support@pkss2sm.analytics</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00b074]/10 border border-[#00b074]/20 flex items-center justify-center text-[#00b074] text-lg shrink-0">
                  ⚡
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Response Time</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Within 24 Hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-zinc-900/60 p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Your Name</label>
                <input 
                  type="text" 
                  placeholder="Md Shamim Hossain" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00b074] transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  placeholder="example@domain.com" 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00b074] transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Describe your project or inquiry..." 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00b074] transition resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#00b074] hover:bg-[#009663] text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-[#00b074]/30 transition transform hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}