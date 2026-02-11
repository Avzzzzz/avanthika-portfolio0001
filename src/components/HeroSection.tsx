import { motion } from "framer-motion";
import FloatingShapes from "./FloatingShapes";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      <FloatingShapes />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-20">
        <motion.p
          className="font-pixel text-xs sm:text-sm text-primary mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ✦ Welcome to my world ✦
        </motion.p>
        <motion.h1
          className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground leading-relaxed mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Designing experiences<br />
          that feel{" "}
          <span className="text-gradient">human, fun,</span>
          <br />
          and meaningful.
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          I craft delightful digital experiences at the intersection of design, code, and creativity.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 mx-auto flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
