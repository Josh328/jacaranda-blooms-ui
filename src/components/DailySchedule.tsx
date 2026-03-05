import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const schedule = [
  { time: "8:00 AM", activity: "Arrival & Free Play", icon: "🌅" },
  { time: "8:30 AM", activity: "Circle Time & Songs", icon: "🎵" },
  { time: "9:00 AM", activity: "Learning Activity", icon: "📚" },
  { time: "10:00 AM", activity: "Snack Time", icon: "🍎" },
  { time: "10:30 AM", activity: "Creative Arts", icon: "🎨" },
  { time: "11:30 AM", activity: "Outdoor Play", icon: "☀️" },
  { time: "12:30 PM", activity: "Lunch", icon: "🍽️" },
  { time: "1:00 PM", activity: "Story & Rest", icon: "📖" },
  { time: "2:00 PM", activity: "Pick Up", icon: "🏠" },
];

const DailySchedule = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-24 bg-sunshine-light" id="schedule" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-jacaranda font-display font-bold text-sm uppercase tracking-widest">Daily Schedule</span>
          <h2 className="font-display font-black text-3xl md:text-5xl text-foreground mt-3">
            A Day at <span className="text-jacaranda">Jacaranda</span> 🕐
          </h2>
          <p className="text-muted-foreground mt-4 font-body">Monday – Friday, 8:00 AM – 2:00 PM</p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {schedule.map((item, i) => (
            <motion.div
              key={item.time}
              className="flex items-center gap-4 py-4 px-6 rounded-xl mb-3 bg-card/80 backdrop-blur-sm shadow-sm"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="font-display font-bold text-navy w-24 text-sm">{item.time}</span>
              <span className="font-body text-foreground font-medium">{item.activity}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DailySchedule;
