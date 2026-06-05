export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full border-t border-white/5 bg-brand-bg flex flex-col md:flex-row justify-between items-center px-6 md:px-20 py-12 gap-8 select-none">
      <div className="font-serif text-2xl tracking-tighter text-on-surface uppercase font-medium">
        AETERNA
      </div>
      
      <div className="font-sans text-[10px] text-on-surface-variant tracking-[0.15em] text-center uppercase font-light">
        © {currentYear} AETERNA DIGITAL CRAFTSMANSHIP. ALL RIGHTS RESERVED.
      </div>
      
      <div className="flex gap-8">
        <a 
          href="#" 
          className="font-sans text-[10px] text-on-surface-variant hover:text-on-surface tracking-[0.2em] transition-all duration-300 uppercase font-medium hover:tracking-widest"
        >
          PRIVACY
        </a>
        <a 
          href="#" 
          className="font-sans text-[10px] text-on-surface-variant hover:text-on-surface tracking-[0.2em] transition-all duration-300 uppercase font-medium hover:tracking-widest"
        >
          TERMS
        </a>
        <a 
          href="#" 
          className="font-sans text-[10px] text-on-surface-variant hover:text-on-surface tracking-[0.2em] transition-all duration-300 uppercase font-medium hover:tracking-widest"
        >
          CONTACT
        </a>
      </div>
    </footer>
  );
}
