import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-surface-border" : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-4 md:gap-8 z-10">
        <img 
          src="/tapmi-logo.png" 
          alt="TAPMI Manipal Logo" 
          className="h-16 md:h-24 w-auto object-contain mix-blend-screen hover:scale-105 transition-transform" 
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://placehold.co/200x100/1a1a1a/ffffff?text=TAPMI+Logo';
          }}
        />
        
        <div className="h-10 md:h-14 w-[1px] bg-secondary/30"></div>
        
        <div className="flex items-center gap-2">
          <img 
            src="/logo.jpeg" 
            alt="Atharva Logo" 
            className="h-20 md:h-28 w-auto object-contain brightness-0 invert hover:scale-105 transition-transform" 
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <span className="hidden font-display font-bold text-xl tracking-widest text-primary">
            ATHARVA
          </span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-secondary absolute left-1/2 -translate-x-1/2">
        <a href="#about" className="hover:text-primary transition-colors">About</a>
        <a href="#impact" className="hover:text-primary transition-colors">Impact</a>
        <a href="#verticals" className="hover:text-primary transition-colors">Verticals</a>
        <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
      </div>

      <a 
        href="#contact"
        className="px-5 py-2 text-sm font-medium bg-primary text-background rounded-full hover:bg-white/90 transition-colors z-10 shrink-0"
      >
        Partner With Us
      </a>
    </motion.nav>
  );
}
