
import React, { useState } from 'react';
import { TRENDS } from './constants.tsx';
import { TrendPage } from './components/TrendPage.tsx';
import { Trend } from './types.ts';
import { AIConsultant } from './components/AIConsultant.tsx';
import { Visualizer } from './components/Visualizer.tsx';

const App: React.FC = () => {
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);

  return (
    <div className="relative w-full h-full bg-black text-white selection:bg-white selection:text-black">
      {/* Fixed Header */}
      <nav className="fixed top-0 inset-x-0 z-[60] bg-gradient-to-b from-black/90 to-transparent">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rotate-45 flex items-center justify-center overflow-hidden">
               <div className="w-full h-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 -rotate-45" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase text-white">Vanguard</span>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-black tracking-[0.3em] uppercase text-zinc-400">
            <span className="text-white/40">Est. 2025</span>
            <div className="w-px h-4 bg-white/10" />
            <span>Digital Archive</span>
          </div>
        </div>
      </nav>

      {/* Full-Screen Snap Scroll Container */}
      <main className="snap-container no-scrollbar">
        {/* Intro Page */}
        <section className="snap-section flex flex-col items-center justify-center bg-black px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-black to-black opacity-60" />
          <div className="relative z-10 text-center space-y-8 max-w-4xl animate-fade-up">
            <h1 className="text-7xl md:text-[10rem] font-serif leading-[0.85] tracking-tighter text-white">
              Trend <br />
              <span className="italic text-zinc-600 block pl-12">Horizon</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-10">
                <p className="max-w-md text-zinc-500 text-sm font-medium leading-relaxed uppercase tracking-widest text-center md:text-left">
                  Gemini AI가 선별한 <br /> 2025년의 10가지 패션 & 라이프스타일 트렌드.
                </p>
                <div className="h-12 w-px bg-zinc-800 hidden md:block" />
                <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-[0.4em] animate-pulse">Scroll to Begin</span>
                    <svg className="w-5 h-5 text-zinc-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
          </div>
        </section>

        {/* Trend Pages */}
        {TRENDS.map((trend, idx) => (
          <TrendPage 
            key={trend.id} 
            trend={trend} 
            index={idx}
            onExplore={setSelectedTrend} 
          />
        ))}
      </main>

      {/* Modal / Detailed View Overlay */}
      {selectedTrend && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black animate-fade-up">
          <div className="sticky top-0 z-[110] p-6 bg-black/90 backdrop-blur-md flex items-center justify-between border-b border-zinc-800">
            <button 
              onClick={() => setSelectedTrend(null)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              Exit Insight
            </button>
            <div className="flex items-center gap-2">
              <span className="text-zinc-600 text-[10px] uppercase font-black tracking-widest">AI Trend Lab</span>
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-12">
              <section className="space-y-6">
                <div>
                  <h2 className="text-5xl font-serif mb-4 leading-tight text-white">{selectedTrend.title}</h2>
                  <p className="text-xl text-zinc-400 font-light italic">{selectedTrend.subtitle}</p>
                </div>
                
                <div className="h-px bg-zinc-800" />
                
                <div className="space-y-4">
                  <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">Analysis</h3>
                  <p className="text-zinc-300 leading-relaxed text-lg font-light">
                    {selectedTrend.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-4">
                  <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">Core Concept</h3>
                    <p className="text-sm text-zinc-400 font-medium leading-relaxed">{selectedTrend.concept}</p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">Application</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedTrend.keywords.map(kw => (
                        <span key={kw} className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-[9px] font-bold uppercase tracking-widest text-zinc-500 rounded-sm">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">Scenarios</h3>
                  <ul className="grid grid-cols-1 gap-2">
                    {selectedTrend.usage.map((use, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-zinc-400 text-sm font-light">
                        <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <Visualizer trend={selectedTrend} />
            </div>

            <div className="lg:col-span-7">
              <div className="sticky top-32 h-[80vh]">
                <AIConsultant trend={selectedTrend} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
