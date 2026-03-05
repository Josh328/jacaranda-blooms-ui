import { motion } from "framer-motion";

const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: 10 + Math.random() * 80,
  delay: Math.random() * 5,
  duration: 3 + Math.random() * 3,
  size: 6 + Math.random() * 8,
}));

const JacarandaTree = () => (
  <div className="relative w-64 h-80 md:w-80 md:h-96 select-none">
    {/* Trunk */}
    <svg viewBox="0 0 200 300" className="absolute inset-0 w-full h-full">
      <path
        d="M90 300 Q85 240 80 200 Q75 170 85 150 Q70 130 75 100 Q80 80 95 70"
        fill="none"
        stroke="hsl(25 30% 30%)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M110 300 Q115 240 120 200 Q125 170 115 150 Q130 130 125 100 Q120 80 105 70"
        fill="none"
        stroke="hsl(25 30% 25%)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Branches */}
      <motion.g animate={{ rotate: [0, 2, -2, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "100px 80px" }}>
        <path d="M90 100 Q60 70 30 50" fill="none" stroke="hsl(25 30% 30%)" strokeWidth="6" strokeLinecap="round" />
        <path d="M110 90 Q140 60 170 40" fill="none" stroke="hsl(25 30% 28%)" strokeWidth="5" strokeLinecap="round" />
        <path d="M85 130 Q50 110 25 85" fill="none" stroke="hsl(25 30% 30%)" strokeWidth="5" strokeLinecap="round" />
        <path d="M115 125 Q150 105 175 80" fill="none" stroke="hsl(25 30% 28%)" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
    </svg>

    {/* Canopy */}
    <motion.div
      className="absolute"
      style={{ top: "-10%", left: "-20%", width: "140%", height: "55%" }}
      animate={{ scale: [1, 1.03, 1], rotate: [0, 1, -1, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      {[
        { cx: "50%", cy: "60%", rx: "45%", ry: "35%", fill: "hsl(270 50% 55% / 0.9)" },
        { cx: "30%", cy: "45%", rx: "30%", ry: "28%", fill: "hsl(270 55% 60% / 0.85)" },
        { cx: "70%", cy: "45%", rx: "30%", ry: "28%", fill: "hsl(270 45% 50% / 0.85)" },
        { cx: "50%", cy: "35%", rx: "28%", ry: "25%", fill: "hsl(270 60% 65% / 0.8)" },
        { cx: "40%", cy: "55%", rx: "25%", ry: "22%", fill: "hsl(270 50% 58% / 0.7)" },
      ].map((e, i) => (
        <svg key={i} className="absolute inset-0 w-full h-full">
          <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} fill={e.fill} />
        </svg>
      ))}
    </motion.div>

    {/* Falling petals */}
    {petals.map((p) => (
      <motion.div
        key={p.id}
        className="absolute rounded-full"
        style={{
          left: `${p.left}%`,
          top: "15%",
          width: p.size,
          height: p.size,
          background: `hsl(${270 + Math.random() * 20} ${50 + Math.random() * 20}% ${60 + Math.random() * 15}%)`,
        }}
        animate={{
          y: [0, 120, 200],
          x: [0, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 60],
          rotate: [0, 180, 360],
          opacity: [0.8, 0.6, 0],
        }}
        transition={{
          duration: p.duration,
          delay: p.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

export default JacarandaTree;
