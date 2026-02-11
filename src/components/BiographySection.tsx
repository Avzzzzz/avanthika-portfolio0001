import { motion } from "framer-motion";
import avatar from "@/assets/ava.jpg";
import avatar2 from "@/assets/ava2.png";

const BiographySection = () => {
  return (
    <section id="biography" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="font-pixel text-lg sm:text-xl text-center text-foreground mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me ✦
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Photo cards */}
          <motion.div
            className="flex justify-center relative h-80 sm:h-96"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* First photo */}
            <motion.div
              className="absolute left-0 top-0 w-64 h-72 sm:w-72 sm:h-80 rounded-2xl overflow-hidden glass-card p-2 z-10"
              whileHover={{
                rotateY: 5,
                rotateX: -5,
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={avatar}
                alt="Avanthika"
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute bottom-4 left-4 right-4 glass-card px-3 py-2 rounded-lg">
                <p className="font-pixel text-[10px] text-foreground">Avanthika ✨</p>
                <p className="text-[10px] text-muted-foreground">Creative Technologist</p>
              </div>
            </motion.div>

            {/* Second photo - diagonal */}
            <motion.div
              className="absolute right-0 bottom-0 w-56 h-64 sm:w-64 sm:h-72 rounded-2xl overflow-hidden glass-card p-2 z-20"
              initial={{ opacity: 0, x: 200, y: 200 }}
              whileInView={{ opacity: 1, x: 20, y: 20 }}
              whileHover={{
                rotateY: -5,
                rotateX: 5,
                scale: 1.02,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={avatar2}
                alt="Avanthika"
                className="w-full h-full object-cover rounded-xl"
              />
            </motion.div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
              <h3 className="font-pixel text-sm text-primary">Who I Am</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Hey there! I’m Avanthika — a creative technologist with a background in electronics and a heart that leans toward design, software, and storytelling. I grew up in Mahe as the only child of my parents, always curious, active, and eager to explore new things.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                I studied Electronics and Communication Engineering at Amrita Vishwa Vidyapeetham, where I discovered that while I enjoyed core engineering, I was most alive when working at the intersection of technology, creativity, and human experience. Over time, design and software became the mediums through which I expressed that curiosity.
              </p>

              <h3 className="font-pixel text-sm text-primary mt-6">What I Love Building</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I love building experiences that feel thoughtful and alive — whether that’s a clean interface, a playful interaction, or a system that quietly solves a real problem. During college, I explored beyond the classroom through cybersecurity with Team bi0s, neuro-related work at the Amrita Mind Brain Centre.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                My interest in software led me to choose electives like Computer Vision, intern at Pixel Logic, and work on projects such as Deepfake Image Detection using CNNs and a medical AI chatbot that helps travelers across Kerala find nearby hospitals and get medical guidance using an LLM.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                I’ve also experimented with freelancing, tried learning by doing (even when things didn’t work out), and started a small aesthetic stationery brand called Eleven:Eleven — a passion project rooted in creativity, design, and manifestation.
              </p>

              <h3 className="font-pixel text-sm text-primary mt-6">My Mindset</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I approach every project with curiosity, empathy, and intention. I enjoy learning across domains — from PLC programming and servo systems in my current role as an Electronics and Control Engineer at Elmach Packages, to designing interfaces in Figma or exploring creative code in my free time.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                I don’t believe in rigid labels. I believe in evolving skills, playful exploration, and building things that feel human. Technology is my tool, design is my language, and creating meaningful experiences is always the goal.
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                {["Figma", "React", "CNNs", "LLM", "Electronics", "Product"].map((tag) => (
                  <span
                    key={tag}
                    className="font-pixel text-[10px] px-3 py-1.5 rounded-full bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BiographySection;
