import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const blockLetters = "BOOKAVISIT".split("");
const colors = [
  "hsl(270 50% 55%)", "hsl(45 95% 60%)", "hsl(230 60% 40%)", "hsl(270 60% 65%)",
  "hsl(45 90% 55%)", "hsl(230 50% 35%)", "hsl(270 50% 50%)", "hsl(45 95% 60%)",
  "hsl(230 60% 45%)", "hsl(270 55% 60%)",
];

const BookingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 bg-navy relative overflow-hidden" id="booking" ref={ref}>
      {/* Decorative alphabet blocks on edges */}
      <div className="absolute top-8 left-0 right-0 flex justify-center gap-2 md:gap-4 pointer-events-none">
        {blockLetters.map((letter, i) => (
          <motion.div
            key={i}
            className="w-8 h-8 md:w-12 md:h-12 rounded-lg flex items-center justify-center font-display font-black text-primary-foreground text-sm md:text-xl shadow-lg"
            style={{ backgroundColor: colors[i] }}
            initial={{ opacity: 0, y: -30, rotate: -10 }}
            animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            {letter}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 pt-16">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h2 className="font-display font-black text-4xl md:text-6xl text-primary-foreground mb-6">
            BOOK A <span className="text-sunshine">VISIT</span>
          </h2>
          <p className="text-primary-foreground/70 font-body text-lg mb-8 max-w-md mx-auto">
            Come see our beautiful space and meet our caring team. Your child's journey starts here!
          </p>

          {/* Contact details */}
          <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-2xl mx-auto">
            {[
              { icon: "📍", label: "Nanyuki, Kenya" },
              { icon: "✉️", label: "hello@jacarandadaycare.co.ke" },
              { icon: "📞", label: "+254 700 000 000" },
              { icon: "🕐", label: "Mon–Fri, 8:00 AM – 2:00 PM" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-navy-light/80 border border-primary-foreground/10 text-primary-foreground/80 font-body text-sm"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <motion.a
            href="#contact"
            className="inline-block px-12 py-5 rounded-full bg-sunshine text-accent-foreground font-display font-bold text-xl shadow-2xl"
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            🌟 Book Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
