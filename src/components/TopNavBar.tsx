import { Bell } from "lucide-react";

export function TopNavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-bg/85 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 md:px-20 h-20">
      <div className="font-serif text-2xl tracking-tighter text-on-surface uppercase font-medium">
        AETERNA
      </div>
      
      <div className="hidden md:flex gap-8 items-center">
        <a 
          href="#" 
          className="font-sans text-xs font-semibold tracking-widest text-on-surface-variant hover:text-on-surface transition-colors uppercase"
        >
          PORTFOLIO
        </a>
        <a 
          href="#" 
          className="font-sans text-xs font-semibold tracking-widest text-on-surface-variant hover:text-on-surface transition-colors uppercase"
        >
          DASHBOARD
        </a>
        <a 
          href="#" 
          className="font-sans text-xs font-semibold tracking-widest text-brand-cyan border-b border-brand-cyan pb-1 uppercase"
        >
          ASSETS
        </a>
        <a 
          href="#" 
          className="font-sans text-xs font-semibold tracking-widest text-on-surface-variant hover:text-on-surface transition-colors uppercase"
        >
          INSIGHTS
        </a>
      </div>

      <div className="flex items-center gap-6">
        <button 
          id="btn_nav_notification"
          className="text-on-surface hover:text-brand-cyan hover:scale-105 active:scale-95 transition-all cursor-pointer relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-brand-cyan rounded-full animate-ping"></span>
        </button>
        
        <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant overflow-hidden hover:border-brand-cyan transition-all cursor-pointer">
          <img 
            alt="User profile avatar" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxkr-IPnR72OCnmxKYs_39nUB611oQl3izzbm6bmtg2zgc8tqkuz762eghWQBAx20sERq6DOxHCNUKXyj59M4IAFrX4ADebj0nzdYm_crD6cmfbZv1fpEykhVRE9tW5wuwW0sbVQNtazOG-dYhzBDH9U6lOYin2jSrHnDkiVpFykriHmAiGlmL91_ePlBucPHNZ1o_1KV6pNazVaNQh_T6_dwCmEkOtd0w6dZh0D3jOoXAHoZqoL1nI4xZjbH0RbIPL_5i_Vj4JLwn"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </nav>
  );
}
