import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import jacarandaTree from "@/assets/jacaranda-tree-real.png";
import heroImg1 from "@/assets/hero-children-1.jpg";
import heroImg2 from "@/assets/hero-children-2.jpg";
import heroImg3 from "@/assets/hero-children-3.jpg";

const images = [heroImg1, heroImg2, heroImg3];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background slideshow */}
      <AnimatePresence>
        {images.map((img, i) =>
          i === current && (
            <motion.img
              key={i}
              src={img}
              alt="Children at Jacaranda Daycare"
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
            />
          )
        )}
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between min-h-screen py-20">
        {/* Left: Swaying Jacaranda Tree */}
        <motion.div
          className="flex-shrink-0 mb-8 lg:mb-0"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.img
            src={jacarandaTree}
            alt="Jacaranda Tree"
            className="w-52 md:w-72 lg:w-80 h-auto drop-shadow-2xl"
            animate={{
              rotate: [0, 1.5, -1.5, 0.8, -0.8, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "bottom center" }}
          />
        </motion.div>

        {/* Right: Text */}
        <motion.div
          className="text-center lg:text-right lg:ml-12 max-w-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Logo text */}
          <div className="flex items-center justify-center lg:justify-end gap-3 mb-6">
            <div className="w-14 h-14 rounded-full bg-jacaranda flex items-center justify-center">
              <span className="text-primary-foreground font-display font-black text-2xl">J</span>
            </div>
            <span className="font-display font-bold text-xl text-primary-foreground tracking-wide">
              Jacaranda Daycare
            </span>
          </div>

          <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl text-primary-foreground leading-tight mb-6">
            Welcome to{" "}
            <span className="text-gradient-jacaranda">Jacaranda</span>{" "}
            <span className="text-sunshine">Daycare</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 font-body mb-8 max-w-lg ml-auto">
            Where every child blooms. A safe, playful, and nurturing environment in the heart of Nanyuki, Kenya.
          </p>

          <motion.a
            href="#booking"
            className="inline-block px-10 py-4 rounded-full bg-sunshine text-accent-foreground font-display font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            🌸 Book a Visit
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 60 Q360 120 720 60 Q1080 0 1440 60 L1440 120 L0 120Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
