import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              More Than <br /> An Event.
            </h2>
            <p className="text-xl md:text-2xl text-secondary font-medium leading-relaxed">
              A full-scale execution engine powered by belief, ownership, and student leadership.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 text-secondary/80 text-lg leading-relaxed"
          >
            <p>
              Atharva is the flagship student-led fest of TAPMI and the oldest committee on campus. 
              What began as Hill Fest in 1986 has grown into one of India’s most respected 
              techno-cultural-management festivals, driven entirely by students.
            </p>
            <p>
              Each edition brings together strategy, creativity, production, partnerships, and purpose. 
              It is not merely a festival, but a leadership crucible where students take full charge, 
              execute under immense pressure, and grow through real-world responsibility.
            </p>
            <p>
              Atharva functions throughout the year like a professional brand team. From building 
              sponsor proposals and managing institutional partnerships, to running multi-phase 
              promotional campaigns and solving real-time on-ground challenges.
            </p>
            <p className="text-primary font-medium mt-8 border-l-2 border-accent pl-6">
              "When students take ownership, they build something far more powerful than a fest. 
              They build legacy."
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
