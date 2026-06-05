import { Sparkles, Loader2, Compass, ShieldAlert, Zap, Layers } from "lucide-react";
import { AIAnalysisResponse } from "../types";

interface AIAnalysisReportProps {
  analysis: AIAnalysisResponse | null;
  isLoading: boolean;
}

export function AIAnalysisReport({ analysis, isLoading }: AIAnalysisReportProps) {
  if (isLoading) {
    return (
      <div className="glass-panel-heavy p-8 border border-brand-cyan/25 min-h-[350px] flex flex-col justify-center items-center gap-6 animate-pulse">
        <Loader2 className="w-10 h-10 text-brand-cyan animate-spin" />
        <div className="text-center space-y-2">
          <div className="font-serif text-lg tracking-wider text-on-surface font-medium">
            CONSULTING GEMINI AI ANALYTICAL ENGINES
          </div>
          <p className="font-sans text-xs tracking-widest text-[#00dce6]/70 uppercase animate-bounce">
            REBALANCING DYNAMIC CORRELATION MATRICES...
          </p>
          <div className="font-sans text-[10px] text-white/30 tracking-widest uppercase">
            CALIBRATING RISK VOLATILITY & TAX ROUTING STRUCTURES
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel p-8 border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-500">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-5 h-5 text-brand-cyan shadow-sm" />
        <h3 className="font-sans text-xs font-bold tracking-[0.2em] text-brand-cyan uppercase">
          AI REBALANCING INTELLIGENCE REPORT
        </h3>
        <span className="ml-auto font-mono text-[10px] text-white/30 tracking-wider">
          LIVE COMPILE
        </span>
      </div>

      {!analysis ? (
        <div className="space-y-6">
          <div className="border-l-2 border-brand-cyan/30 pl-4 py-1">
            <h4 className="font-serif text-lg text-on-surface mb-2 font-medium">
              Simulation Armed
            </h4>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              Adjust the slider allocations on the left control panel to adjust the strategic weighting of Asset Alpha, Beta, and Gamma.
            </p>
          </div>
          <p className="font-sans text-xs text-brand-cyan font-medium leading-relaxed bg-brand-cyan/5 p-4 border border-brand-cyan/15 tracking-wide">
            Click <strong className="text-on-surface">EXECUTE REBALANCING</strong> above to trigger server-side Gemini intelligence models. This will generate deep-tech asset optimizations and structural asset routing blueprints for your custom allocation.
          </p>
        </div>
      ) : (
        <div className="space-y-8 animate-fadeIn">
          {/* Executive Summary */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-on-surface-variant font-sans text-[11px] font-bold tracking-widest uppercase">
              <Compass className="w-4 h-4 text-brand-cyan" />
              Executive Assessment
            </div>
            <p className="font-serif text-lg text-on-surface leading-relaxed font-light italic">
              "{analysis.executiveSummary}"
            </p>
          </div>

          {/* Grid of details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
            {/* Matrix Routing explanation */}
            <div className="space-y-3 p-4 bg-white/[0.01] border border-white/5">
              <div className="flex items-center gap-2 text-brand-cyan font-sans text-[10px] font-bold tracking-widest uppercase">
                <Layers className="w-3.5 h-3.5" />
                MATRIX CAPITAL ROUTING
              </div>
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed font-light">
                {analysis.matrixFlowDescription}
              </p>
            </div>

            {/* Yield & Risk Trade-offs */}
            <div className="space-y-3 p-4 bg-white/[0.01] border border-white/5">
              <div className="flex items-center gap-2 text-brand-gold font-sans text-[10px] font-bold tracking-widest uppercase">
                <ShieldAlert className="w-3.5 h-3.5" />
                YIELD-RISK OPTIMIZATION
              </div>
              <p className="font-sans text-xs text-on-surface-variant leading-relaxed font-light">
                {analysis.impactBreakdown}
              </p>
            </div>
          </div>

          {/* Strategic Advisor recommendation */}
          <div className="p-5 bg-brand-cyan/[0.02] border border-brand-cyan/10">
            <div className="flex items-center gap-2 text-brand-cyan font-sans text-[11px] font-bold tracking-widest uppercase mb-2">
              <Zap className="w-4 h-4" />
              Elite Advisor Recommendation
            </div>
            <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
              {analysis.strategicRecomendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
