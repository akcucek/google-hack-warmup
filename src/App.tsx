import { useState, useEffect } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  LifeBuoy, 
  MessageSquare, 
  PhoneCall, 
  ShieldAlert, 
  Sparkles,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Action {
  step: number;
  instruction: string;
  type: 'immediate' | 'precaution' | 'escalation';
  confidence: 'VERIFIED' | 'CAUTION' | 'UNKNOWN';
}

interface Analysis {
  intent: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  summary: string;
  risks: string[];
  uncertainty: 'LOW' | 'MEDIUM' | 'HIGH';
  actions: Action[];
  do_not_do: string[];
  requires_verification: boolean;
}

const SAMPLE_ANALYSIS: Analysis = {
  intent: "Possible medical emergency involving loss of consciousness",
  urgency: "EMERGENCY",
  summary: "A person with blood pressure history has fainted and is not responding normally.",
  risks: ["Stroke", "Cardiac issue", "Low blood pressure collapse"],
  uncertainty: "MEDIUM",
  actions: [
    {
      step: 1,
      instruction: "Check if she is breathing and has a pulse",
      type: "immediate",
      confidence: "VERIFIED"
    },
    {
      step: 2,
      instruction: "Lay her flat and elevate legs slightly",
      type: "immediate",
      confidence: "VERIFIED"
    },
    {
      step: 3,
      instruction: "Call emergency medical services immediately",
      type: "escalation",
      confidence: "VERIFIED"
    }
  ],
  do_not_do: [
    "Do not give food or water if unconscious",
    "Do not leave her alone"
  ],
  requires_verification: false
};

function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  useEffect(() => {
    // Initial load show sample
    setTimeout(() => {
       setAnalysis(SAMPLE_ANALYSIS);
    }, 800);
  }, []);

  const handleBridge = () => {
    if (!input.trim()) return;
    setLoading(true);
    setAnalysis(null);
    
    // Simulate AI Processing
    setTimeout(() => {
      setLoading(false);
      // For demo purposes, we cycle some logic or just return the sample logic for any input
      setAnalysis(SAMPLE_ANALYSIS);
    }, 2500);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'EMERGENCY': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'HIGH': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'MEDIUM': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-6 md:p-12 w-full flex flex-col gap-8 min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 glass-panel bg-purple-500/20 border-purple-500/30">
            <Zap className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight glow-text font-heading">
              Universal Intent Bridge
            </h1>
            <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">
              AI Command Engine v4.2.0
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm">
           <div className="flex items-center gap-2 text-emerald-400">
             <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
             System Optimal
           </div>
           <div className="px-3 py-1 glass-panel text-xs text-slate-400">
             Local Time: {new Date().toLocaleTimeString()}
           </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <MessageSquare className="w-4 h-4 text-purple-400" />
                Messy Input Transcript
              </label>
              <span className="text-[10px] text-slate-500 font-mono">ENCRYPTED STREAM</span>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste voice transcript, medical observations, or news alerts here..."
              className="w-full h-64 bg-slate-900/50 border border-white/5 rounded-xl p-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-purple-500/30 transition-all resize-none font-sans"
            />
            <button
              onClick={handleBridge}
              disabled={loading || !input.trim()}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-purple-500/20"
            >
              {loading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" />
                  Bridging Intent...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Extract Actionable Data
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 flex flex-col gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              <div className="text-sm font-medium">Risk Filter</div>
              <div className="text-[10px] text-slate-500 uppercase">Worst-case scenario prioritization active.</div>
            </div>
            <div className="glass-panel p-4 flex flex-col gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div className="text-sm font-medium">Verification</div>
              <div className="text-[10px] text-slate-500 uppercase">External fact-check layer cross-referencing.</div>
            </div>
          </div>
        </section>

        {/* Right Column: Analysis */}
        <section className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!analysis && !loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[500px] glass-panel border-dashed border-white/10 flex flex-col items-center justify-center p-12 text-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                   <Activity className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-400">System Ready</h3>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto">Input unstructured data into the bridge to generate a structured, safe action plan.</p>
                </div>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[500px] glass-panel flex flex-col items-center justify-center p-12 gap-8"
              >
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-t-2 border-r-2 border-purple-500 animate-spin"></div>
                  <Zap className="w-10 h-10 text-purple-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold tracking-tight mb-2">Analyzing Semantics</h3>
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-purple-400"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {analysis && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                {/* Intent & Urgency Header */}
                <div className="glass-panel p-6 border-l-4 border-l-purple-500">
                   <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                         <div className="px-3 py-1 rounded-full text-[10px] font-bold tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/20">
                           INTENT EXTRACTED
                         </div>
                         <div className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest border ${getUrgencyColor(analysis.urgency)}`}>
                           {analysis.urgency}
                         </div>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        98.4% CONFIDENCE SCORE
                      </div>
                   </div>
                   <h2 className="text-3xl font-bold mb-3 font-heading leading-tight">{analysis.intent}</h2>
                   <p className="text-slate-400 line-clamp-2">{analysis.summary}</p>
                </div>

                {/* Steps Section */}
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                   <div className="flex flex-col gap-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                         <LifeBuoy className="w-4 h-4" />
                         Structured Action Plan
                      </h3>
                      <div className="flex flex-col gap-3">
                        {analysis.actions.map((action) => (
                          <div key={action.step} className="glass-panel p-4 flex gap-4 items-start hover:bg-white/5 transition-colors border-white/10 group">
                            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-sm font-bold border border-white/5 group-hover:border-purple-500/30 transition-all">
                              {action.step}
                            </div>
                            <div className="flex-grow">
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[10px] font-bold uppercase tracking-tighter ${
                                  action.type === 'immediate' ? 'text-red-400' : 'text-amber-400'
                                }`}>
                                  {action.type}
                                </span>
                                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  {action.confidence}
                                </span>
                              </div>
                              <p className="text-md text-slate-200">{action.instruction}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-600 mt-1 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                          </div>
                        ))}
                      </div>
                   </div>
                </div>

                {/* Risks & Safety */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="glass-panel p-5 border-white/10">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2 mb-4">
                         <ShieldAlert className="w-4 h-4" />
                         Critical Risks
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {analysis.risks.map((risk, i) => (
                          <div key={i} className="px-3 py-1.5 rounded-lg bg-red-500/5 border border-red-500/10 text-xs text-red-200">
                             {risk}
                          </div>
                        ))}
                      </div>
                   </div>
                   <div className="glass-panel p-5 border-white/10">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-amber-500 flex items-center gap-2 mb-4">
                         <AlertTriangle className="w-4 h-4" />
                         Do Not Attempt
                      </h3>
                      <ul className="space-y-2">
                        {analysis.do_not_do.map((item, i) => (
                          <li key={i} className="text-xs text-amber-100 flex items-start gap-2">
                             <div className="mt-1 w-1 h-1 rounded-full bg-amber-500 flex-shrink-0" />
                             {item}
                          </li>
                        ))}
                      </ul>
                   </div>
                </div>

                {/* Escalation/Footer */}
                <div className="glass-panel p-6 bg-blue-500/5 border-blue-500/20 flex items-center justify-between gap-6">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                         <PhoneCall className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-blue-100 italic">Emergency Protocol Active</div>
                        <div className="text-xs text-blue-300">Contact local emergency services immediately for assistance.</div>
                      </div>
                   </div>
                   <button className="px-6 py-2 bg-blue-600 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/40">
                      ESCALATE NOW
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="mt-auto pt-12 text-center text-[10px] text-slate-600 font-mono tracking-widest uppercase pb-6">
        Universal Intent Bridge | Global Safety Initiative | Non-Prescriptive Guidance Only
      </footer>
    </div>
  );
}

export default App;
