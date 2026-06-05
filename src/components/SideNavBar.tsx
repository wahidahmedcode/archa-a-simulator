import { useState } from "react";
import { LayoutGrid, TrendingUp, BarChart3, FileText, Settings } from "lucide-react";

interface SideNavBarProps {
  onInquireClick: () => void;
}

export function SideNavBar({ onInquireClick }: SideNavBarProps) {
  const [activeItem, setActiveItem] = useState("SIMULATION");

  const menuItems = [
    { name: "OVERVIEW", icon: LayoutGrid },
    { name: "SIMULATION", icon: TrendingUp },
    { name: "ANALYTICS", icon: BarChart3 },
    { name: "DOCUMENTS", icon: FileText },
    { name: "SETTINGS", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[rgba(14,14,14,0.95)] backdrop-blur-2xl border-r border-white/5 flex flex-col py-8 gap-6 hidden xl:flex mt-20">
      <div className="px-6 mb-4">
        <div className="font-sans text-[10px] text-brand-cyan uppercase tracking-[0.2em] font-bold mb-1">
          Portfolio Tier
        </div>
        <div className="font-serif text-[20px] text-on-surface font-medium">
          VHNW Tier 1
        </div>
      </div>
      
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          return (
            <div
              key={item.name}
              id={`nav_sidebar_${item.name.toLowerCase()}`}
              onClick={() => setActiveItem(item.name)}
              className={`flex items-center gap-4 py-3.5 px-6 cursor-pointer transition-all ${
                isActive
                  ? "text-brand-cyan font-semibold border-l-2 border-brand-cyan bg-[rgba(0,220,230,0.04)]"
                  : "text-on-surface-variant hover:bg-white/5 border-l-2 border-transparent"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-sans text-xs tracking-widest font-medium uppercase">
                {item.name}
              </span>
            </div>
          );
        })}
      </nav>
      
      <div className="mt-auto px-6">
        <button 
          id="btn_sidebar_inquire"
          onClick={onInquireClick}
          className="w-full py-4 border border-brand-cyan text-brand-cyan font-sans text-xs font-bold tracking-[0.2em] rounded-none hover:bg-brand-cyan/10 hover:shadow-[0_0_15px_rgba(0,220,230,0.2)] active:scale-98 transition-all cursor-pointer uppercase"
        >
          INQUIRE
        </button>
      </div>
    </aside>
  );
}
