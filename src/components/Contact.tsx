import { Instagram, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 border-t border-surface-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <h2 className="font-display text-3xl font-bold mb-4">Connect With Us</h2>
          <p className="text-secondary max-w-md mx-auto md:mx-0">
            For sponsorships, collaborations, or any event-related queries, 
            feel free to reach out to our team. We’ll be happy to connect.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a 
            href="mailto:atharva.tapmi@manipal.edu" 
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-surface/60 backdrop-blur-md border border-surface-border hover:bg-surface-hover transition-colors"
          >
            <Mail className="w-5 h-5 text-secondary" />
            <span className="font-medium text-sm">atharva.tapmi@manipal.edu</span>
          </a>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://www.instagram.com/atharva.tapmi/" 
              target="_blank" rel="noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-surface/60 backdrop-blur-md border border-surface-border hover:bg-surface-hover transition-colors text-secondary hover:text-primary"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/atharva-tapmi-377987173/" 
              target="_blank" rel="noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-surface/60 backdrop-blur-md border border-surface-border hover:bg-surface-hover transition-colors text-secondary hover:text-primary"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="max-w-7xl mx-auto mt-24 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-secondary text-sm"
      >
        <p>© {new Date().getFullYear()} ATHARVA. All Rights Reserved.</p>
        <p>T A Pai Management Institute (TAPMI)</p>
      </motion.div>
    </section>
  );
}
