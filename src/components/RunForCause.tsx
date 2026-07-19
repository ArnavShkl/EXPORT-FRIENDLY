import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function RunForCause() {
  return (
    <section className="py-24 px-6 md:px-12 overflow-hidden border-t border-surface-border bg-surface/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* CSR Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm">
              <Heart className="w-4 h-4" />
              Social Impact
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Run For A Cause
            </h2>
            
            <p className="text-xl text-secondary">
              A decade-long commitment to driving change. Through our flagship CSR marathon, 
              we combine endurance with empathy.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-surface/60 backdrop-blur-md border border-surface-border hover:border-accent/50 transition-colors group">
                <div className="text-4xl font-bold text-primary font-mono mb-2 group-hover:scale-105 transition-transform origin-left">₹3.2L+</div>
                <div className="text-secondary text-sm font-medium">Raised for social causes</div>
              </div>
              <div className="p-6 rounded-2xl bg-surface/60 backdrop-blur-md border border-surface-border hover:border-accent/50 transition-colors group">
                <div className="text-4xl font-bold text-primary font-mono mb-2 group-hover:scale-105 transition-transform origin-left">2000+</div>
                <div className="text-secondary text-sm font-medium">Tickets sold uniting the community</div>
              </div>
            </div>

            <p className="text-secondary mt-4">
              Supported <strong className="text-primary">One Good Step</strong> (pediatric cancer) and <strong className="text-primary">Planet Mars Foundation</strong> (girl child empowerment).
            </p>
          </motion.div>

          {/* Foundations Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-10 rounded-3xl bg-slate-800 backdrop-blur-md border border-surface-border flex flex-col justify-center h-full shadow-lg"
          >
            <h3 className="font-display text-2xl font-bold mb-10 text-center">Supported Foundations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center justify-items-center w-full px-4">
              <img 
                src="/one-good-step-logo.png" 
                alt="One Good Step Foundation" 
                className="w-48 md:w-56 h-auto object-contain rounded-xl"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = "https://placehold.co/400x150/1a1a1a/ffffff?text=One+Good+Step";
                }}
              />
              <img 
                src="/planet-mars-foundation.png" 
                alt="Planet Mars Foundation" 
                className="w-48 md:w-56 h-auto object-contain rounded-xl"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = "https://placehold.co/400x150/1a1a1a/ffffff?text=Planet+Mars";
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
