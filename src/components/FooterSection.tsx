import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Facebook, Instagram, Youtube, MessageCircle, Send } from "lucide-react";

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const FooterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon. 🌸");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <footer className="bg-navy py-20" id="contact" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display font-bold text-xl text-primary-foreground mb-6">Get in Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl bg-navy-light text-primary-foreground placeholder:text-primary-foreground/40 border border-primary-foreground/10 focus:outline-none focus:ring-2 focus:ring-jacaranda font-body"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl bg-navy-light text-primary-foreground placeholder:text-primary-foreground/40 border border-primary-foreground/10 focus:outline-none focus:ring-2 focus:ring-jacaranda font-body"
              />
              <textarea
                placeholder="Your Message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-xl bg-navy-light text-primary-foreground placeholder:text-primary-foreground/40 border border-primary-foreground/10 focus:outline-none focus:ring-2 focus:ring-jacaranda font-body resize-none"
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-sunshine text-accent-foreground font-display font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display font-bold text-xl text-primary-foreground mb-6">Find Us</h3>
            <div className="rounded-2xl overflow-hidden shadow-lg h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127672.7!2d37.0!3d0.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x178788a6e5e8c6b7%3A0x9c3ef1c2f3c2a2e2!2sNanyuki%2C%20Kenya!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jacaranda Daycare Location - Nanyuki, Kenya"
              />
            </div>
            <p className="text-primary-foreground/60 font-body text-sm mt-3">📍 Nanyuki, Kenya</p>
          </motion.div>

          {/* Social & info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-display font-bold text-xl text-primary-foreground mb-6">Follow Us</h3>
            <div className="flex gap-4 mb-8">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-12 h-12 rounded-full bg-jacaranda/20 flex items-center justify-center text-primary-foreground hover:bg-jacaranda transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>

            <div className="space-y-3 text-primary-foreground/70 font-body text-sm">
              <p>📞 +254 700 000 000</p>
              <p>✉️ hello@jacarandadaycare.co.ke</p>
              <p>🕐 Mon–Fri, 8:00 AM – 2:00 PM</p>
            </div>

            <div className="mt-8 pt-6 border-t border-primary-foreground/10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-jacaranda flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-black text-sm">J</span>
                </div>
                <span className="font-display font-bold text-primary-foreground text-sm">Jacaranda Playgroup</span>
              </div>
              <p className="text-primary-foreground/40 font-body text-xs">
                © 2026 Jacaranda Playgroup. All rights reserved.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
