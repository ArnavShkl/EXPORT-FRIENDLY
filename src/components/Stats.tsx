import { motion, useInView, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const stats = [
  { num: 6500, suffix: "+", format: true, label: "Campus Footfall", sub: "Over 3 days of events" },
  { num: 39, suffix: "", format: false, label: "Years of Legacy", sub: "Since 1986" },
  { num: 14, suffix: "+", format: false, label: "Management Events", sub: "Across domains" },
  { num: 6074, suffix: "", format: true, label: "Registrations", sub: "Nationwide participation" },
  { num: 1.89, suffix: "M+", format: false, isFloat: true, label: "Digital Impressions", sub: "Total reach" },
  { num: 53, suffix: "K+", format: false, label: "Accounts Reached", sub: "On Instagram" },
];

function AnimatedCounter({ num, suffix, format, isFloat }: { num: number, suffix: string, format?: boolean, isFloat?: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(0, {
    bounce: 0,
    duration: 2500
  });

  useEffect(() => {
    if (inView) {
      spring.set(num);
    }
  }, [inView, spring, num]);

  const display = useTransform(spring, (current) => {
    if (isFloat) {
      return current.toFixed(2) + suffix;
    }
    const rounded = Math.round(current);
    if (format) {
      return rounded.toLocaleString() + suffix;
    }
    return rounded + suffix;
  });

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Stats() {
  return (
    <section id="impact" className="py-24 px-6 md:px-12 border-y border-surface-border relative bg-surface/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Scale &amp; Reach</h2>
          <p className="text-secondary">The numbers behind the 39th edition of Atharva.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-surface/60 backdrop-blur-md border border-surface-border hover:border-accent/50 transition-colors group"
            >
              <div className="font-mono text-4xl md:text-5xl font-medium text-primary mb-4 group-hover:scale-105 transition-transform origin-left inline-block">
                <AnimatedCounter num={stat.num} suffix={stat.suffix} format={stat.format} isFloat={stat.isFloat} />
              </div>
              <div className="font-medium text-lg text-primary mb-1">{stat.label}</div>
              <div className="text-secondary text-sm">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
