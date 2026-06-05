import { Sliders } from "../types";

interface MatrixVisualizationProps {
  sliders: Sliders;
}

export function MatrixVisualization({ sliders }: MatrixVisualizationProps) {
  // Compute reactive styles based on slider percentage metrics
  let totalAlloc = sliders.val1 + sliders.val2 + sliders.val3;
  if (totalAlloc === 0) totalAlloc = 1;

  // Let curve widths scale dynamically based on allocation shares
  const prismWidth = Math.max(0.5, (sliders.val1 / 100) * 8);
  const monolithWidth = Math.max(0.5, (sliders.val3 / 100) * 8);
  const twinWidth = Math.max(0.5, (sliders.val2 / 100) * 8);

  const yieldOpacity = Math.max(0.2, (sliders.val1 / 100) * 0.9);
  const riskOpacity = Math.max(0.2, (sliders.val3 / 100) * 0.9);
  const twinOpacity = Math.max(0.2, (sliders.val2 / 100) * 0.9);

  // Speed up flow animation for higher allocations
  const flowDur1 = sliders.val1 > 0 ? `${Math.max(1, 5 - (sliders.val1 / 20))}s` : "0s";
  const flowDur2 = sliders.val3 > 0 ? `${Math.max(1.5, 6 - (sliders.val3 / 20))}s` : "0s";

  return (
    <div className="lg:col-span-6 relative aspect-square glass-panel flex flex-col items-center justify-center overflow-hidden p-6 min-h-[450px] md:h-[550px] border border-white/5 shadow-2xl">
      {/* Abstract Architectural Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="matrix_grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5"></path>
              <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.5)" />
            </pattern>
          </defs>
          <rect fill="url(#matrix_grid)" height="100%" width="100%"></rect>
        </svg>
      </div>

      {/* Blueprint Alignment Crosshairs */}
      <div className="absolute top-4 left-4 font-mono text-[8px] text-white/20 select-none">GRID: AX-502</div>
      <div className="absolute top-4 right-4 font-mono text-[8px] text-white/20 select-none">SYS: CALIBRATED</div>
      
      <h3 className="absolute top-8 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-on-surface-variant">
        Capital Shift Matrix
      </h3>

      {/* SVG Canvas for Sankey/Flow Matrix */}
      <div className="relative w-full h-full flex items-center justify-center mt-6">
        <svg 
          viewBox="0 0 400 400" 
          className="w-full max-w-[340px] md:max-w-[380px] h-full transition-all duration-300 drop-shadow-[0_0_15px_rgba(0,220,230,0.15)]"
        >
          {/* Defs for gradients & indicators */}
          <defs>
            <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00dce6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#005a5f" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e9c349" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#543c00" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Connectors (Capital Shift Channels) */}
          
          {/* Active Realloc channels: Prism (50, 100) -> Yield Optimizer (350, 100) */}
          <path 
            d="M 50,100 Q 200,200 350,100" 
            fill="none" 
            stroke="#00dce6" 
            strokeWidth={prismWidth} 
            opacity={yieldOpacity}
            className="transition-all duration-300"
          />
          {/* Flowing animated dashes along top curve */}
          {sliders.val1 > 5 && (
            <path 
              d="M 50,100 Q 200,200 350,100" 
              fill="none" 
              stroke="#ffffff" 
              strokeWidth={Math.max(1, prismWidth * 0.4)} 
              strokeDasharray="6, 12"
              opacity={0.7}
              style={{ animation: `dash ${flowDur1} linear infinite` }}
              className="animated-matrix-flow"
            />
          )}

          {/* Tax Optimized channels: Monolith (50, 300) -> Risk Balancer (350, 300) */}
          <path 
            d="M 50,300 Q 200,200 350,300" 
            fill="none" 
            stroke="#e9c349" 
            strokeWidth={monolithWidth} 
            opacity={riskOpacity}
            className="transition-all duration-300"
          />
          {/* Flowing animated dashes along bottom curve */}
          {sliders.val3 > 5 && (
            <path 
              d="M 50,300 Q 200,200 350,300" 
              fill="none" 
              stroke="#ffffff" 
              strokeWidth={Math.max(1, monolithWidth * 0.4)} 
              strokeDasharray="6, 12"
              opacity={0.6}
              style={{ animation: `dash ${flowDur2} linear infinite` }}
              className="animated-matrix-flow"
            />
          )}

          {/* Left Vertical Curve matching Digital Twin allocation */}
          <path 
            d="M 50,100 Q 120,200 50,300" 
            fill="none" 
            stroke="#00dce6" 
            strokeWidth={twinWidth} 
            opacity={twinOpacity * 0.5}
            className="transition-all duration-300"
          />
          {/* Right Vertical Curve */}
          <path 
            d="M 350,100 Q 280,200 350,300" 
            fill="none" 
            stroke="#e9c349" 
            strokeWidth={twinWidth * 0.8} 
            opacity={twinOpacity * 0.5}
            className="transition-all duration-300"
          />

          {/* Node Anchors with interactive dimensions */}
          
          {/* Source: Prism (Top-Left) */}
          <circle cx="50" cy="100" r={5 + (sliders.val1 / 20)} fill="#00dce6" className="transition-all duration-300 cursor-pointer" />
          <circle cx="50" cy="100" r={10 + (sliders.val1 / 15)} fill="none" stroke="#00dce6" strokeWidth="1" opacity="0.3" className="transition-all duration-300 animate-pulse" />

          {/* Dest: Monolith (Bottom-Left) */}
          <circle cx="50" cy="300" r={5 + (sliders.val3 / 20)} fill="#00dce6" className="transition-all duration-300 cursor-pointer" />
          <circle cx="50" cy="300" r={10 + (sliders.val3 / 15)} fill="none" stroke="#00dce6" strokeWidth="1" opacity="0.2" className="transition-all duration-300" />

          {/* Yield Optimizer (Top-Right) */}
          <circle cx="350" cy="100" r={5 + (sliders.val1 / 20)} fill="#00dce6" className="transition-all duration-300" />
          <circle cx="350" cy="100" r={10 + (sliders.val1 / 15)} fill="none" stroke="#00dce6" strokeWidth="1" opacity="0.2" className="transition-all duration-300" />

          {/* Risk Balancer (Bottom-Right) */}
          <circle cx="350" cy="300" r={5 + (sliders.val3 / 20)} fill="#e9c349" className="transition-all duration-300" />
          <circle cx="350" cy="300" r={10 + (sliders.val3 / 15)} fill="none" stroke="#e9c349" strokeWidth="1" opacity="0.2" className="transition-all duration-300" />

          {/* Center Fusion Calibrator Hub */}
          <g transform="translate(200, 200)">
            <circle cx="0" cy="0" r={12 + (sliders.val2 / 10)} fill="none" stroke="#00dce6" strokeWidth="1" opacity="0.4" className="animate-spin transition-all duration-500" style={{ animationDuration: '8s' }} />
            <circle cx="0" cy="0" r={6 + (sliders.val2 / 15)} fill="#00dce6" className="transition-all duration-300 shadow-lg drop-shadow-[0_0_8px_#00dce6]" />
            <circle cx="0" cy="0" r="2" fill="#ffffff" />
          </g>
        </svg>

        {/* HUD Labels surrounding the SVG elements */}
        <div className="absolute top-[21%] left-[8%] md:left-[12%] font-sans text-[9px] font-medium tracking-wider text-on-surface-variant uppercase select-none">
          SOURCE: PRISM
        </div>
        <div className="absolute bottom-[21%] left-[8%] md:left-[12%] font-sans text-[9px] font-medium tracking-wider text-on-surface-variant uppercase select-none">
          DEST: MONOLITH
        </div>
        <div className="absolute top-[21%] right-[8%] md:right-[1.1:1rem] font-sans text-[9px] font-medium tracking-wider text-on-surface-variant uppercase select-none text-right">
          YIELD OPTIMIZER
        </div>
        <div className="absolute bottom-[21%] right-[8%] md:right-[1.1:1rem] font-sans text-[9px] font-medium tracking-wider text-on-surface-variant uppercase select-none text-right">
          RISK BALANCER
        </div>
      </div>

      {/* Legends Footer indicator status */}
      <div className="absolute bottom-8 flex flex-wrap justify-center gap-x-8 gap-y-2 px-4 text-center">
        <div className="flex items-center gap-2 font-sans text-[11px] font-semibold tracking-widest text-[#00dce6] uppercase">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan shadow-[0_0_5px_#00dce6] inline-block"></span>
          active reallocation
        </div>
        <div className="flex items-center gap-2 font-sans text-[11px] font-semibold tracking-widest text-[#e9c349] uppercase">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-gold shadow-[0_0_5px_#e9c349] inline-block"></span>
          tax optimized path
        </div>
      </div>
    </div>
  );
}
