import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 py-12 border-t border-border-primary/40 px-4 md:px-8">
      <div className="max-w-5xl mx-auto flex flex-row flex-wrap items-center justify-between gap-4 sm:gap-6 text-center">
        
        <p className="text-[11px] text-text-dim font-normal tracking-wide text-left">
          &copy; 2026 Rahul Raja Tejwani. All rights reserved.
        </p>
        
        {/* Quick Icon Links */}
        <div className="flex items-center gap-3">
          <a 
            href="https://github.com/tejwani-rahul" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-8 h-8 rounded-full bg-bg-subtle text-text-primary hover:bg-text-primary/10 transition-all duration-300 flex items-center justify-center border border-border-muted hover:border-text-primary" 
            aria-label="GitHub"
          >
            <img src="/icons/github.svg" alt="GitHub" className="w-3.5 h-3.5 object-contain dark:invert" />
          </a>
          <a 
            href="https://www.linkedin.com/in/rahultejwani" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-8 h-8 rounded-full bg-bg-subtle text-[#0a66c2] hover:bg-[#0a66c2]/10 transition-all duration-300 flex items-center justify-center border border-border-muted hover:border-[#0a66c2]" 
            aria-label="LinkedIn"
          >
            <img src="/icons/linkedin.svg" alt="LinkedIn" className="w-3.5 h-3.5 object-contain" />
          </a>
          <a 
            href="mailto:rahul.tejwani.456@gmail.com" 
            className="w-8 h-8 rounded-full bg-bg-subtle text-[#ea4335] hover:bg-[#ea4335]/10 transition-all duration-300 flex items-center justify-center border border-border-muted hover:border-[#ea4335]" 
            aria-label="Email"
          >
            <Mail size={12} />
          </a>
        </div>

      </div>
    </footer>
  );
}
