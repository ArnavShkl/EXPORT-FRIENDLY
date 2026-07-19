import { motion } from "motion/react";

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 md:px-12 border-t border-surface-border bg-surface/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Meet the Team
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-secondary max-w-2xl mx-auto"
          >
            The passionate senior committee driving Atharva's vision forward.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl overflow-hidden border border-surface-border bg-surface/60 backdrop-blur-md w-fit mx-auto relative max-w-5xl"
        >
          {/* Note: The user uploaded an image attachment but did not supply it directly via the filesystem, so we reference the standard path they'll upload it to */}
          <img 
            src="/senior_team.png" 
            alt="Senior Team"
            className="w-auto h-auto max-w-full max-h-[75vh] object-contain"
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null;
              target.src = "https://placehold.co/1000x600/1a1a1a/ffffff?text=Senior+Team";
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
