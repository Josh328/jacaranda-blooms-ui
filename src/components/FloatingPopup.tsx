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
              {/* Banner text positioned on the poster the child holds */}
              <div className="relative">
                <div className="absolute top-[46%] left-1/2 -translate-x-1/2 w-[70%] text-center z-10">
                  <p className="font-display font-bold text-navy text-[11px] md:text-sm leading-tight drop-shadow-sm">
                    📋 Book a Visit Today!
                  </p>
                  <a
                    href="#booking"
                    className="inline-block mt-1 px-4 py-1.5 rounded-full bg-sunshine text-accent-foreground font-display font-bold text-[10px] md:text-xs shadow-md hover:shadow-lg transition-shadow"
                  >
                    Book Now
                  </a>
                </div>
                <img
                  src={popupChild}
                  alt="3D cartoon child holding a poster"
                  className="w-40 md:w-48 h-auto drop-shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingPopup;
