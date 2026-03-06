import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import popupChild from "@/assets/popup-child.png";

const FloatingPopup = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) {
      const reappear = setTimeout(() => setVisible(true), 5 * 60 * 1000);
      return () => clearTimeout(reappear);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-6 z-50 flex items-end gap-0"
          initial={{ opacity: 0, y: 60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.8 }}
          transition={{ type: "spring", damping: 15 }}
        >
          {/* 3D Cartoon Child */}
          <motion.img
            src={popupChild}
            alt="Cartoon child holding poster"
            className="w-28 md:w-36 h-auto -mr-4 relative z-10 drop-shadow-lg"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Poster overlay on the child's blank sign area */}
          <div className="relative bg-card rounded-2xl shadow-2xl p-5 max-w-[220px] border-2 border-jacaranda/30 mb-8">
            <button
              onClick={() => setVisible(false)}
              className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center font-bold text-sm shadow-md hover:scale-110 transition-transform"
            >
              ✕
            </button>
            <p className="font-display font-bold text-foreground text-sm mb-3">
              📋 Book a Visit Today!
            </p>
            <a
              href="#booking"
              className="block text-center px-4 py-2 rounded-full bg-sunshine text-accent-foreground font-display font-bold text-sm shadow hover:shadow-lg transition-shadow"
            >
              Book Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingPopup;
