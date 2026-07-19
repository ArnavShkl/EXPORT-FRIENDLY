import { motion } from "motion/react";

const sponsorLogos = [
  { name: "Crocs", src: "/crocs-logo.png" },
  { name: "ICICI Bank", src: "/icici-bank-logo.png" },
  { name: "iPlanet", src: "/iplanet-logo.png" },
  { name: "ixigo", src: "/ixigo-logo.png" },
  { name: "Monster Energy", src: "/monster-energy-logo.png" },
  { name: "QuillBot", src: "/quillbot-logo.png" },
  { name: "Royal Enfield", src: "/royal-enfield-logo.png" },
  { name: "Starbucks", src: "/starbucks-logo.png" },
  { name: "United Toyota", src: "/united-toyota-logo.png", className: "scale-[1.35]" }
];

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-24 border-t border-surface-border bg-surface/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Our Partners</h2>
          <p className="text-secondary">The brands that power Atharva's vision and scale.</p>
        </motion.div>
      </div>

      {/* Slider Band */}
      <div className="relative w-full bg-slate-200/90 py-10 flex overflow-hidden group">
        <div className="flex w-max animate-[slide_40s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[...sponsorLogos, ...sponsorLogos].map((sponsor, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[50vw] sm:w-[33.33vw] md:w-[25vw] lg:w-[16.66vw] xl:w-[14vw] flex items-center justify-center px-8"
            >
              <img
                src={sponsor.src}
                alt={sponsor.name}
                className={`w-full max-w-[140px] md:max-w-[180px] h-20 object-contain grayscale hover:grayscale-0 transition-all duration-300 ${sponsor.className || ''}`}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = `https://placehold.co/400x150/1a1a1a/ffffff?text=${sponsor.name.replace(/ /g, '+')}`;
                }}
              />
              <div className="hidden font-display text-xl font-bold text-slate-800 text-center">
                {sponsor.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

