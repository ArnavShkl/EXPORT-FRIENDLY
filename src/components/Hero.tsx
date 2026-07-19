import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center pt-20">
      <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-[url('/background-image.jpg')] bg-cover bg-center mix-blend-lighten opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </motion.div>

      <motion.div style={{ opacity: opacityText }} className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium text-secondary/60 mb-10 tracking-[0.2em] uppercase"
        >
          40th Edition • Coming Soon
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-8"
        >
          Where Legacy <br className="hidden md:block" /> Meets Leadership
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-secondary max-w-2xl mb-12 leading-relaxed"
        >
          A 39-year-old tradition of creativity, competition, and culture. 
          One of India’s longest-standing student-run B-school fests bringing together 
          management rigor, cultural expression, and social impact.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-8"
        >
          <a href="#about" className="w-full sm:w-auto px-8 py-4 bg-primary text-background font-medium rounded-full hover:scale-105 transition-transform duration-300">
            Discover Atharva
          </a>
          <a href="#impact" className="w-full sm:w-auto px-8 py-4 bg-surface/50 backdrop-blur-md text-primary border border-surface-border font-medium rounded-full hover:bg-surface-hover transition-colors duration-300">
            View Impact Report
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="https://unstop.com/college-fests/atharva-2026-the-39th-edition-where-the-dawn-ignites-every-star-t-a-pai-management-institute-tapmi-manipal-422295"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-surface/30 border border-surface-border hover:bg-surface/50 transition-colors text-sm text-secondary hover:text-white group"
          >
            <span>Explore Events on</span>
            <img 
              src="https://d8it4huxumps7.cloudfront.net/uploads/images/unstop/svg/unstop-logo.svg" 
              alt="Unstop" 
              className="h-4 filter brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity" 
            />
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        style={{ opacity: opacityText }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-secondary animate-bounce"
      >
        <a href="#about" aria-label="Scroll down">
          <ChevronDown className="w-6 h-6 opacity-50 hover:opacity-100 transition-opacity" />
        </a>
      </motion.div>
    </section>
  );
}
