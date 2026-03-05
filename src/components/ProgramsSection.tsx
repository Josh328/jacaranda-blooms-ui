import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import programLearning from "@/assets/program-learning.jpg";
import programCreative from "@/assets/program-creative.jpg";
import programOutdoor from "@/assets/program-outdoor.jpg";

const programs = [
  {
    title: "Play-Based Learning",
    description: "Learning through games, storytelling, and interactive play that sparks curiosity and builds foundational skills.",
    image: programLearning,
    icon: "🎲",
  },
  {
    title: "Creative Activities",
    description: "Art, music, drawing, and crafts that encourage self-expression and develop fine motor skills.",
    image: programCreative,
    icon: "🎨",
  },
  {
    title: "Outdoor Exploration",
    description: "Playground adventures and nature activities that build confidence, teamwork, and a love for the outdoors.",
    image: programOutdoor,
    icon: "🌿",
  },
];

const ProgramCard = ({ program, index }: { program: typeof programs[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-2xl transition-shadow"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        <span className="absolute bottom-4 left-4 text-4xl">{program.icon}</span>
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-xl text-foreground mb-2">{program.title}</h3>
        <p className="font-body text-muted-foreground leading-relaxed">{program.description}</p>
      </div>
    </motion.div>
  );
};

const ProgramsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 bg-background" id="programs" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-jacaranda font-display font-bold text-sm uppercase tracking-widest">Our Programs</span>
          <h2 className="font-display font-black text-3xl md:text-5xl text-foreground mt-3">
            Where Learning Meets <span className="text-sunshine">Fun</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
