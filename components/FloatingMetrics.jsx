'use client';
import { useEffect, useState } from 'react';

// ১০০টি ইউনিক ডিজাইনের পুল
const generateAllDesigns = () => {
  const designs = [];
  const baseTerms = [
    'Stat', 'ML', 'Data', 'Model', 'Vector', 'Matrix', 'Graph', 'Node',
    'Semantic', 'Kinetic', 'Loss', 'Accuracy', 'Precision', 'Recall',
    'F1', 'Epoch', 'Batch', 'Tensor', 'Cluster', 'Regress'
  ];
  const suffixes = [
    '_fit(X,y)', '.optimize()', '.predict()', '.sync()', '.compute()',
    '.deploy()', '.train()', '.validate()', '.evaluate()', '.compile()'
  ];
  // Updated colors matching the sunset rose/maroon theme
  const colors = [
    { border: 'border-rose-500/40', text: 'text-rose-300', dot: 'bg-rose-400' },
    { border: 'border-red-500/40', text: 'text-red-300', dot: 'bg-red-400' },
    { border: 'border-pink-500/40', text: 'text-pink-300', dot: 'bg-pink-400' },
    { border: 'border-rose-600/40', text: 'text-rose-200', dot: 'bg-rose-500' },
    { border: 'border-red-600/40', text: 'text-red-200', dot: 'bg-red-500' }
  ];

  for (let i = 0; i < 100; i++) {
    const term = baseTerms[i % baseTerms.length];
    const color = colors[i % colors.length];
    const typeRnd = i % 4;

    let design;
    if (typeRnd === 0) {
      design = { type: 'badge', content: `${term}${suffixes[i % suffixes.length]}`, ...color };
    } else if (typeRnd === 1) {
      design = { type: 'progress', label: `${term} Metric`, val: `${(99.0 + (i % 10) / 10).toFixed(1)}%`, ...color };
    } else if (typeRnd === 2) {
      design = { type: 'dataPoint', label: `${term}_ID`, val: `${(Math.random() * 1000).toFixed(4)}`, ...color };
    } else {
      design = { type: 'code', code: `const ${term.toLowerCase()} = ${term.toUpperCase()}(...);`, ...color };
    }
    designs.push(design);
  }
  return designs;
};

const ALL_DESIGNS = generateAllDesigns();

// ৪টি ফিক্সড কর্নার স্লট (সঠিক অ্যান্টি-ক্লকওয়াইজ সিকোয়েন্স: টপ-লেফট -> বটম-লেফট -> বটম-রাইট -> টপ-রাইট)
const CORNER_SLOTS = [
  { id: 'top-left', style: { top: '12rem', left: '6%' } },       // ১. টপ-লেফট কর্নার
  { id: 'bottom-left', style: { top: '32rem', left: '6%' } },    // ২. বটম-লেফট কর্নার
  { id: 'bottom-right', style: { top: '32rem', right: '6%' } },   // ৩. বটম-রাইট কর্নার
  { id: 'top-right', style: { top: '12rem', right: '6%' } }      // ৪. টপ-রাইট কর্নার
];

export default function FloatingMetrics() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDesign, setCurrentDesign] = useState(() => ALL_DESIGNS[0]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // প্রথমে কার্ডটি ফেইড আউট (Fade out) হবে
      setIsVisible(false);

      setTimeout(() => {
        // অ্যান্টি-ক্লকওয়াইজ অর্ডারে পরবর্তী স্লটে ইনডেক্স শিফট হবে (০ -> ১ -> ২ -> ৩ -> আবার ০)
        setCurrentIndex((prevIndex) => (prevIndex + 1) % CORNER_SLOTS.length);
        
        // নতুন একটি র‍্যান্ডম ডিজাইন সিলেক্ট করা হবে
        const randomDesign = ALL_DESIGNS[Math.floor(Math.random() * ALL_DESIGNS.length)];
        setCurrentDesign(randomDesign);

        // এরপর কার্ডটি ফেইড ইন (Fade in) হয়ে দৃশ্যমান হবে
        setIsVisible(true);
      }, 600); // ফেইড আউট হওয়ার জন্য ০.৬ সেকেন্ড সময় দেওয়া হলো

    }, 4500); // প্রতি ৪.৫ সেকেন্ড পর পর পরবর্তী কর্নারে মুভ করবে

    return () => clearInterval(interval);
  }, []);

  const activeSlot = CORNER_SLOTS[currentIndex];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div
        // Background box updated to match the deep maroon theme (bg-[#0d0407]/90 or bg-rose-950/90)
        className={`absolute hidden lg:flex flex-col gap-1.5 bg-[#0d0407]/90 border ${currentDesign.border} px-4 py-3 rounded-2xl backdrop-blur-md shadow-2xl transition-all duration-700 ease-in-out ${
          isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'
        }`}
        style={activeSlot.style}
      >
        {currentDesign.type === 'badge' && (
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${currentDesign.dot} animate-ping shadow-[0_0_12px_currentColor]`} />
            <span className={`text-sm font-mono ${currentDesign.text} tracking-wide`}>{currentDesign.content}</span>
          </div>
        )}

        {currentDesign.type === 'progress' && (
          <div className="w-44">
            <div className={`flex justify-between ${currentDesign.text} text-xs font-mono mb-1.5`}>
              <span>{currentDesign.label}</span>
              <span className={`text-white font-bold`}>{currentDesign.val}</span>
            </div>
            <div className="w-full bg-rose-950/60 h-2 rounded-full overflow-hidden">
              <div className={`h-full ${currentDesign.dot} w-[99.8%] animate-pulse`} />
            </div>
          </div>
        )}

        {currentDesign.type === 'dataPoint' && (
          <div className="flex items-center justify-between gap-5">
            <div className={`text-xs ${currentDesign.text} uppercase tracking-widest`}>{currentDesign.label}</div>
            <div className={`text-sm font-mono font-bold text-white`}>{currentDesign.val}</div>
          </div>
        )}

        {currentDesign.type === 'code' && (
          <div className={`flex items-center gap-2.5 font-mono ${currentDesign.text} text-xs`}>
            <span className="text-rose-700">$</span>
            <span>{currentDesign.code}</span>
          </div>
        )}
      </div>
    </div>
  );
}