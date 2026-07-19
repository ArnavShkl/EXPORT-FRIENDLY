import { motion } from "motion/react";
import { Briefcase, CalendarDays, Megaphone } from "lucide-react";

const verticals = [
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Corporate Interface",
    points: [
      "Secures strategic corporate sponsorships and resources.",
      "Manages high-value industry partnerships and B2B relations.",
      "Ensures seamless hospitality for esteemed guests and speakers.",
      "Drives the financial engine to operate the fest at a massive scale."
    ],
  },
  {
    icon: <CalendarDays className="w-8 h-8" />,
    title: "Events & CSR",
    points: [
      "Executes 14+ intense Management Events across diverse domains.",
      "Organizes 20+ Cultural Events under the Xpressions banner.",
      "Spearheads the flagship CSR initiative 'Run For A Cause'.",
      "Ensures flawless logistical coordination and participant experience."
    ],
  },
  {
    icon: <Megaphone className="w-8 h-8" />,
    title: "Branding & PR",
    points: [
      "Crafts the overarching narrative and creative identity.",
      "Drives nationwide Public Relations and digital media strategy.",
      "Manages content production, social media outreach, and storytelling.",
      "Amplifies Atharva's visibility, generating millions of digital impressions."
    ],
  },
];

export default function Verticals() {
  return (
    <section id="verticals" className="py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
            The Engine
          </h2>
          <p className="text-xl text-secondary max-w-2xl">
            Three specialized verticals working in unison to power the 
            largest student-driven initiative on campus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {verticals.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="p-10 rounded-3xl bg-surface/60 backdrop-blur-md border border-surface-border hover:bg-surface-hover transition-colors flex flex-col"
            >
              <div className="w-16 h-16 rounded-2xl bg-background/80 border border-surface-border flex items-center justify-center text-accent mb-8">
                {v.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{v.title}</h3>
              <ul className="space-y-4 text-secondary flex-grow">
                {v.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
