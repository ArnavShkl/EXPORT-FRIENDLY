import { motion } from "motion/react";

const events = [
  {
    title: "Libas",
    description: "A high-energy fashion show competition where college teams showcase elaborate costumes, choreography, and dramatic storytelling on the runway.",
    image: "/libas.png"
  },
  {
    title: "Vibes",
    description: "The iconic dance showdown where elite B-schoolers leave their PPTs behind to hustle on stage and clash contrasting genres into absolute fusion perfection",
    image: "/vibes.png"
  },
  {
    title: "Battle of Bands",
    description: "An electrifying live music competition where student bands from across genres and colleges compete in front of a high-energy crowd and expert judges.",
    image: "/battle-of-bands.png"
  }
];

export default function CulturalEvents() {
  return (
    <section id="cultural" className="py-32 px-6 md:px-12 bg-surface/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Xpressions
            </h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              The vibrant soul of Atharva, where art, music, and fashion collide on the grandest stage.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl bg-surface/60 backdrop-blur-md border border-surface-border overflow-hidden flex flex-col hover:border-accent/50 transition-colors"
            >
              <div className="aspect-[4/5] overflow-hidden relative bg-black">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src = `https://placehold.co/800x1000/1a1a1a/ffffff?text=${event.title.replace(/ /g, '+')}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              </div>
              
              <div className="p-8 -mt-20 relative z-10 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-display tracking-tight mb-4 group-hover:text-accent transition-colors">{event.title}</h3>
                <p className="text-secondary leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
