import { useState, useEffect, FormEvent } from "react";
import { TopNavBar } from "./components/TopNavBar";
import { SideNavBar } from "./components/SideNavBar";
import { MatrixVisualization } from "./components/MatrixVisualization";
import { AIAnalysisReport } from "./components/AIAnalysisReport";
import { Footer } from "./components/Footer";
import { computeMetrics, handleSliderChange } from "./utils";
import { Sliders, AIAnalysisResponse } from "./types";
import { 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  HelpCircle,
  X,
  Sparkles,
  RefreshCw,
  Send,
  CheckCircle2,
  Lock,
  Unlock
} from "lucide-react";

export default function App() {
  // Default values matching screen: 45%, 30%, 25%
  const [sliders, setSliders] = useState<Sliders>({
    val1: 45,
    val2: 30,
    val3: 25,
  });

  // Slider lock feature (Digital Craftsmanship: Allow locking an asset weighting)
  const [lockedSliders, setLockedSliders] = useState<{ [key in keyof Sliders]: boolean }>({
    val1: false,
    val2: false,
    val3: false
  });

  // Derived mathematical indicators matching high-fidelity baseline
  const metrics = computeMetrics(sliders);

  // Gemini active rebalancing reports
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResponse | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Inquire dialog overlay
  const [showInquire, setShowInquire] = useState(false);
  const [inquireSent, setInquireSent] = useState(false);
  const [inquireForm, setInquireForm] = useState({
    name: "",
    vaultId: "AE-VAULT-991",
    objective: "Yield Optimization & Tax Preservation",
    notes: ""
  });

  // Helper notice state
  const [showNotification, setShowNotification] = useState<string | null>(
    "Simulation Loaded: Vault #AE-VAULT-991 rebalanced to target standards."
  );

  // Auto Dismiss Notification
  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => setShowNotification(null), 8000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  // Handle active rebalancing via secure Gemini endpoint
  const executeRebalancing = async () => {
    setIsAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch("/api/rebalance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sliders,
          totalYield: metrics.totalYield,
          risk: metrics.riskLabel,
          liquidity: metrics.liquidityScore,
          netIncome: metrics.netIncome,
          taxLiability: metrics.taxLiability,
          leverage: metrics.leverageRatio
        }),
      });

      if (!response.ok) {
        throw new Error("Secure rebalance calculation returned server failure code.");
      }

      const data = await response.json();
      if (data.success && data.analysis) {
        setAiAnalysis(data.analysis);
        setShowNotification("AI Shifting Matrix compiled and dispatched successfully.");
      } else {
        throw new Error(data.error || "Execution failed to assemble analysis.");
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Failed to finalize compilation with server engines.");
      setShowNotification("Error: High-priority model communication issue.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Reset sliders back to premium baseline configurations
  const resetSimulation = () => {
    setSliders({
      val1: 45,
      val2: 30,
      val3: 25,
    });
    setLockedSliders({
      val1: false,
      val2: false,
      val3: false
    });
    setAiAnalysis(null);
    setAiError(null);
    setShowNotification("System restored to baseline Obsidian alignment standards.");
  };

  // Safe user slider adjust controller incorporating proportional locking
  const handleSliderValue = (key: keyof Sliders, newVal: number) => {
    // If locked, reject edits
    if (lockedSliders[key]) return;

    // Check if other two are both locked (which leaves 0 degrees of freedom, block adjust)
    const otherKeys = (Object.keys(sliders) as (keyof Sliders)[]).filter(k => k !== key);
    if (lockedSliders[otherKeys[0]] && lockedSliders[otherKeys[1]]) {
      setShowNotification("Action Blocked: Both neighboring parameters are currently locked.");
      return;
    }

    setSliders(prev => {
      // Perform dynamic proportional reallocation keeping sum precisely 100
      const adjusted = handleSliderChange(key, newVal, prev, lockedSliders);
      return adjusted;
    });
  };

  // Handle Inquiries submission
  const handleInquireSubmit = (e: FormEvent) => {
    e.preventDefault();
    setInquireSent(true);
    setTimeout(() => {
      setInquireSent(false);
      setShowInquire(false);
      setInquireForm({ name: "", vaultId: "AE-VAULT-991", objective: "Yield Optimization & Tax Preservation", notes: "" });
      setShowNotification("Investment request logged. Our principal advisor will connect directly.");
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-on-surface font-sans antialiased overflow-x-hidden selection:bg-brand-cyan/25 selection:text-white pb-12">
      
      {/* Decorative background radial glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-cyan/[0.03] rounded-full blur-[120px] pointer-events-none select-none"></div>
      <div className="absolute bottom-1/4 right-[10%] w-[600px] h-[600px] bg-brand-gold/[0.02] rounded-full blur-[140px] pointer-events-none select-none"></div>

      {/* Persistent Top Nav Bar */}
      <TopNavBar />

      {/* Floating System Announcements */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 glass-panel-heavy p-4 border-l-2 border-brand-cyan flex items-center gap-3 shadow-2xl animate-slideUp">
          <Activity className="w-4 h-4 text-brand-cyan animate-pulse" />
          <span className="font-sans text-[11px] font-semibold tracking-wide text-on-surface uppercase pr-4">
            {showNotification}
          </span>
          <button 
            onClick={() => setShowNotification(null)}
            className="text-white/40 hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss Announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Shared Sidebar and Main Grid */}
      <div className="flex w-full">
        <SideNavBar onInquireClick={() => setShowInquire(true)} />

        {/* Content Section */}
        <main className="flex-1 xl:ml-64 pt-32 px-6 md:px-12 xl:px-20 pb-24 min-h-screen w-full">
          
          {/* Main Title Banner section */}
          <header className="max-w-4xl mb-14 text-left">
            <div className="flex items-center gap-3 mb-4 select-none">
              <span className="w-8 h-[1px] bg-brand-cyan"></span>
              <span className="font-sans text-xs font-bold text-brand-cyan uppercase tracking-[0.25em]">
                Digital Craftsmanship Simulator
              </span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-5xl font-medium mb-4 text-on-surface leading-tight tracking-tight">
              Strategic Rebalancing: <span className="italic font-normal text-brand-cyan neon-glow">The Obsidian Portfolio</span>
            </h1>
            <p className="font-sans text-sm md:text-base font-light text-on-surface-variant leading-relaxed max-w-3xl">
              Simulate capital reallocation across your architectural holdings to optimize yield and risk-adjusted returns through our proprietary AI-driven shift matrix.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Asset controller sliders */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-2 select-none">
                <h3 className="font-sans text-xs font-bold tracking-[0.15em] text-on-surface-variant uppercase">
                  Asset Allocation Control
                </h3>
                <span className="font-sans text-[10px] text-brand-cyan font-semibold tracking-wider bg-brand-cyan/5 px-2 py-0.5 border border-brand-cyan/15 uppercase">
                  Total: {sliders.val1 + sliders.val2 + sliders.val3}%
                </span>
              </div>

              {/* Slider 1: Asset Alpha */}
              <div className="glass-panel p-6 rounded-none relative transition-all duration-300 hover:border-white/10 group">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="font-sans text-[9px] text-on-surface-variant block font-bold uppercase tracking-wider mb-1">
                      Asset Alpha
                    </span>
                    <span className="font-sans text-sm text-on-surface font-medium block">
                      The Obsidian Prism
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      id="btn_lock_prism"
                      onClick={() => setLockedSliders(prev => ({ ...prev, val1: !prev.val1 }))}
                      className="text-white/30 hover:text-brand-cyan transition-colors"
                      title={lockedSliders.val1 ? "Unlock Slider" : "Lock Weight"}
                      aria-label={lockedSliders.val1 ? "Unlock Prism slider" : "Lock Prism slider"}
                    >
                      {lockedSliders.val1 ? <Lock className="w-3.5 h-3.5 text-brand-cyan" /> : <Unlock className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </button>
                    <span className="font-sans text-lg font-semibold text-brand-cyan text-right tracking-tight w-12 select-none neon-glow">
                      {sliders.val1}%
                    </span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0"
                  max="100"
                  value={sliders.val1}
                  disabled={lockedSliders.val1}
                  onChange={(e) => handleSliderValue("val1", parseInt(e.target.value) || 0)}
                  className={`w-full cursor-pointer ${lockedSliders.val1 ? "opacity-40" : ""}`}
                />
              </div>

              {/* Slider 2: Asset Beta */}
              <div className="glass-panel p-6 rounded-none relative transition-all duration-300 hover:border-white/10 group">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="font-sans text-[9px] text-on-surface-variant block font-bold uppercase tracking-wider mb-1">
                      Asset Beta
                    </span>
                    <span className="font-sans text-sm text-on-surface font-medium block">
                      Digital Twin 08
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      id="btn_lock_twin"
                      onClick={() => setLockedSliders(prev => ({ ...prev, val2: !prev.val2 }))}
                      className="text-white/30 hover:text-brand-cyan transition-colors"
                      title={lockedSliders.val2 ? "Unlock Slider" : "Lock Weight"}
                      aria-label={lockedSliders.val2 ? "Unlock Twin slider" : "Lock Twin slider"}
                    >
                      {lockedSliders.val2 ? <Lock className="w-3.5 h-3.5 text-brand-cyan" /> : <Unlock className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </button>
                    <span className="font-sans text-lg font-semibold text-brand-cyan text-right tracking-tight w-12 select-none neon-glow">
                      {sliders.val2}%
                    </span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0"
                  max="100"
                  value={sliders.val2}
                  disabled={lockedSliders.val2}
                  onChange={(e) => handleSliderValue("val2", parseInt(e.target.value) || 0)}
                  className={`w-full cursor-pointer ${lockedSliders.val2 ? "opacity-40" : ""}`}
                />
              </div>

              {/* Slider 3: Asset Gamma */}
              <div className="glass-panel p-6 rounded-none relative transition-all duration-300 hover:border-white/10 group">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="font-sans text-[9px] text-on-surface-variant block font-bold uppercase tracking-wider mb-1">
                      Asset Gamma
                    </span>
                    <span className="font-sans text-sm text-on-surface font-medium block">
                      Azure Monolith
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      id="btn_lock_monolith"
                      onClick={() => setLockedSliders(prev => ({ ...prev, val3: !prev.val3 }))}
                      className="text-white/30 hover:text-brand-cyan transition-colors"
                      title={lockedSliders.val3 ? "Unlock Slider" : "Lock Weight"}
                      aria-label={lockedSliders.val3 ? "Unlock Monolith slider" : "Lock Monolith slider"}
                    >
                      {lockedSliders.val3 ? <Lock className="w-3.5 h-3.5 text-brand-cyan" /> : <Unlock className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />}
                    </button>
                    <span className="font-sans text-lg font-semibold text-brand-cyan text-right tracking-tight w-12 select-none neon-glow">
                      {sliders.val3}%
                    </span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0"
                  max="100"
                  value={sliders.val3}
                  disabled={lockedSliders.val3}
                  onChange={(e) => handleSliderValue("val3", parseInt(e.target.value) || 0)}
                  className={`w-full cursor-pointer ${lockedSliders.val3 ? "opacity-40" : ""}`}
                />
              </div>
            </div>

            {/* Central Column: Capital Shift Matrix Visualizer */}
            <MatrixVisualization sliders={sliders} />

            {/* Right Column: Impact Intelligent Metrics output */}
            <div className="lg:col-span-3 space-y-6">
              <h3 className="font-sans text-xs font-bold tracking-[0.15em] text-on-surface-variant uppercase border-b border-white/5 pb-3">
                Impact Intelligence
              </h3>

              {/* Yield Gauge card */}
              <div className="glass-panel p-6 border-l-2 border-brand-cyan group hover:bg-white/[0.01] transition-colors relative">
                <span className="font-sans text-[9px] font-bold text-on-surface-variant block uppercase tracking-wider mb-2 select-none">
                  Projected Annual Yield
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-medium text-on-surface select-all">
                    {metrics.totalYield.toFixed(1)}%
                  </span>
                  <span className="font-sans text-[11px] text-brand-cyan font-bold tracking-widest neon-glow">
                    {metrics.yieldDelta >= 0 ? "+" : ""}{metrics.yieldDelta.toFixed(1)}% Δ
                  </span>
                </div>
                {/* Thin Gauge Indicator Line */}
                <div className="w-full bg-white/[0.08] h-[2px] mt-4 relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-brand-cyan shadow-[0_0_8px_rgba(0,220,230,0.8)] transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(5, metrics.totalYield * 7))}%` }}
                  ></div>
                </div>
              </div>

              {/* Risk Gauge Card */}
              <div className="glass-panel p-6 border-l-2 border-brand-gold group hover:bg-white/[0.01] transition-colors relative">
                <span className="font-sans text-[9px] font-bold text-on-surface-variant block uppercase tracking-wider mb-2 select-none">
                  Risk Volatility
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-3xl font-medium text-on-surface select-all">
                    {metrics.riskLabel}
                  </span>
                  <AlertTriangle className="w-4 h-4 text-brand-gold animate-pulse" />
                </div>
                {/* Thin Gauge Line */}
                <div className="w-full bg-white/[0.08] h-[2px] mt-4 relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-brand-gold transition-all duration-500" 
                    style={{ width: `${metrics.riskValue}%` }}
                  ></div>
                </div>
              </div>

              {/* Liquidity Card */}
              <div className="glass-panel p-6 border-l-2 border-white/50 group hover:bg-white/[0.01] transition-colors relative">
                <span className="font-sans text-[9px] font-bold text-on-surface-variant block uppercase tracking-wider mb-2 select-none">
                  Liquidity Score
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-medium text-on-surface select-all">
                    {metrics.liquidityScore}/100
                  </span>
                </div>
                {/* Thin Gauge Line */}
                <div className="w-full bg-white/[0.08] h-[2px] mt-4 relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-on-surface transition-all duration-500" 
                    style={{ width: `${metrics.liquidityScore}%` }}
                  ></div>
                </div>
              </div>
            </div>

          </div>

          {/* Lower Section: Detailed Ledger Metrics Panel and Action CTAs */}
          <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Expanded ledger card container */}
            <div className="lg:col-span-8 glass-panel p-8 flex flex-col justify-center">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {/* Metric Item 1 */}
                <div className="space-y-1 text-left">
                  <span className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                    Net Operating Income
                  </span>
                  <span className="font-serif text-xl text-on-surface block select-all font-medium">
                    ${metrics.netIncome.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </span>
                  <span className="text-[10px] text-brand-cyan block font-semibold tracking-wider">
                    {metrics.incomeDelta >= 0 ? "+" : ""}${Math.round(metrics.incomeDelta / 1000)}k ESTIMATED
                  </span>
                </div>

                {/* Metric Item 2 */}
                <div className="space-y-1 text-left">
                  <span className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                    Tax Liability
                  </span>
                  <span className="font-serif text-xl text-on-surface block select-all font-medium">
                    ${metrics.taxLiability.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </span>
                  <span className="text-[10px] text-brand-gold block font-semibold tracking-wider">
                    -${Math.abs(Math.round(metrics.taxDelta / 1000))}k OPTIMIZED
                  </span>
                </div>

                {/* Metric Item 3 */}
                <div className="space-y-1 text-left">
                  <span className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                    Leverage Ratio
                  </span>
                  <span className="font-serif text-xl text-on-surface block select-all font-medium">
                    {metrics.leverageRatio.toFixed(1)}%
                  </span>
                  <span className="text-[10px] text-on-surface-variant block tracking-widest uppercase font-medium">
                    {metrics.leverageLabel}
                  </span>
                </div>

                {/* Metric Item 4 */}
                <div className="space-y-1 text-left">
                  <span className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                    Simulation ID
                  </span>
                  <span className="font-serif text-xl text-on-surface block select-all font-medium">
                    #AE-9921-X
                  </span>
                  <span className="text-[10px] text-on-surface-variant block tracking-widest uppercase font-medium">
                    PROVISIONAL
                  </span>
                </div>
              </div>
            </div>

            {/* CTA panel matching screenshot constraints */}
            <div className="lg:col-span-4 flex flex-col gap-4 justify-center">
              <button 
                id="btn_execute_rebalancing"
                onClick={executeRebalancing}
                disabled={isAiLoading}
                className="w-full flex items-center justify-center gap-2 bg-brand-cyan text-brand-bg font-sans text-xs font-bold py-5 tracking-[0.2em] rounded-none hover:bg-brand-cyan/95 hover:shadow-[0_0_20px_rgba(0,220,230,0.4)] active:scale-[0.98] transition-all cursor-pointer select-none uppercase disabled:opacity-50"
              >
                {isAiLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    EXECUTING COMPILATION...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    EXECUTE REBALANCING
                  </>
                )}
              </button>

              <button 
                id="btn_reset_simulation"
                onClick={resetSimulation}
                className="w-full border border-outline-variant text-on-surface-variant font-sans text-xs font-bold py-4 tracking-[0.2em] rounded-none hover:text-on-surface hover:border-on-surface transition-all cursor-pointer select-none uppercase"
              >
                RESET SIMULATION
              </button>
            </div>
          </section>

          {/* Secure GenAI Report Container */}
          <section className="mt-8 transition-all duration-500">
            {aiError && (
              <div className="p-4 mb-6 bg-red-950/40 border border-red-900/30 text-red-200 text-xs font-mono rounded-none">
                {aiError}
              </div>
            )}
            <AIAnalysisReport analysis={aiAnalysis} isLoading={isAiLoading} />
          </section>

        </main>
      </div>

      {/* Inquire Dialog Overlay Drawer */}
      {showInquire && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-bg/80 backdrop-blur-md">
          <div className="glass-panel-heavy max-w-lg w-full p-8 relative border border-white/10 shadow-2xl animate-scaleIn">
            <button 
              id="btn_close_inquiry"
              onClick={() => setShowInquire(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors cursor-pointer"
              aria-label="Close inquiry window"
            >
              <X className="w-5 h-5" />
            </button>

            {inquireSent ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-16 h-16 text-brand-cyan mx-auto animate-bounce" />
                <h3 className="font-serif text-xl text-on-surface font-medium">Inquiry Dispatched Successfully</h3>
                <p className="font-sans text-xs text-on-surface-variant tracking-widest uppercase">
                  ARCHITECTING WEALTH CHANNELS WITH PRIVATE DESK
                </p>
                <p className="font-sans text-sm text-white/60 leading-relaxed font-light">
                  Your simulated allocations and vault constraints have been dispatched directly to the primary portfolio desk. Expect communication via sarowarhosen1101@gmail.com.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquireSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-on-surface font-light mb-1">
                    Connect with Principal Advisor & Desk
                  </h3>
                  <p className="font-sans text-[10px] text-brand-cyan uppercase tracking-widest font-bold">
                    Aeterna Vault Coordination Desk
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block" htmlFor="input_inquiry_name">
                      Full Legal Name / Entity
                    </label>
                    <input 
                      id="input_inquiry_name"
                      type="text" 
                      required
                      placeholder="e.g., Sarowar Hosen Co."
                      value={inquireForm.name}
                      onChange={e => setInquireForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/[0.02] border-b border-white/10 py-2.5 px-1 font-sans text-sm text-on-surface focus:outline-none focus:border-brand-cyan transition-colors"
                    />
                  </div>

                  {/* Vault ID (read-only) */}
                  <div className="space-y-1">
                    <label className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block" htmlFor="input_inquiry_vault">
                      Vault Reference ID
                    </label>
                    <input 
                      id="input_inquiry_vault"
                      type="text" 
                      readOnly
                      value={inquireForm.vaultId}
                      className="w-full bg-white/[0.01] border-b border-white/5 py-2.5 px-1 font-sans text-sm text-white/40 focus:outline-none"
                    />
                  </div>

                  {/* Objective option selector */}
                  <div className="space-y-1">
                    <label className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block select-none" htmlFor="select_inquiry_objective">
                      Simulation Objective
                    </label>
                    <select
                      id="select_inquiry_objective"
                      value={inquireForm.objective}
                      onChange={e => setInquireForm(prev => ({ ...prev, objective: e.target.value }))}
                      className="w-full bg-brand-charcoal text-on-surface border-b border-white/10 py-2.5 focus:outline-none focus:border-brand-cyan cursor-pointer"
                    >
                      <option value="Yield Optimization & Tax Preservation">Yield Optimization & Tax Preservation</option>
                      <option value="Aggressive Reallocation Expansion">Aggressive Reallocation Expansion</option>
                      <option value="Liquidity Safeguarding Profile">Liquidity Safeguarding Profile</option>
                      <option value="Full Liquid Architectural Re-leverage">Full Liquid Architectural Re-leverage</option>
                    </select>
                  </div>

                  {/* Notes text area */}
                  <div className="space-y-1">
                    <label className="font-sans text-[9px] font-bold text-on-surface-variant uppercase tracking-wider block" htmlFor="textarea_inquiry_notes">
                      Brief Execution Directives
                    </label>
                    <textarea 
                      id="textarea_inquiry_notes"
                      rows={3}
                      placeholder="Note specific risk threshold tolerances or structural parameters..."
                      value={inquireForm.notes}
                      onChange={e => setInquireForm(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full bg-white/[0.02] border-b border-white/10 py-2 px-1 font-sans text-xs text-on-surface focus:outline-none focus:border-brand-cyan resize-none transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    id="submit_inquiry_button"
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-brand-cyan text-brand-bg font-sans text-xs font-bold py-4 tracking-[0.2em] rounded-none hover:bg-brand-cyan/95 transition-all cursor-pointer uppercase shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    SUBMIT INQUIRY
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Persistent Footer */}
      <Footer />
    </div>
  );
}
