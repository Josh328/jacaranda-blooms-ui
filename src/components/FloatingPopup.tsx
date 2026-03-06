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
          className="fixed bottom-6 left-6 z-50"
          initial={{ opacity: 0, y: 60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.8 }}
          transition={{ type: "spring", damping: 15 }}
        >
          <div className="relative">
            {/* Close button */}
            <button
              onClick={() => setVisible(false)}
              className="absolute -top-2 right-0 z-20 w-7 h-7 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center font-bold text-sm shadow-md hover:scale-110 transition-transform"
            >
              ✕
            </button>

            {/* 3D Child holding poster - poster text overlaid on the image */}
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src={popupChild}
                alt="3D cartoon child holding a poster"
                className="w-36 md:w-44 h-auto drop-shadow-lg"
              />
              {/* Text overlaid on the child's poster/sign area */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                <div className="bg-card/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border-2 border-jacaranda/30 text-center max-w-[140px]">
                  <p className="font-display font-bold text-foreground text-xs mb-2 leading-tight">
                    📋 Book a Visit Today!
                  </p>
                  <a
                    href="#booking"
                    className="block px-3 py-1.5 rounded-full bg-sunshine text-accent-foreground font-display font-bold text-xs shadow hover:shadow-lg transition-shadow"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingPopup;
