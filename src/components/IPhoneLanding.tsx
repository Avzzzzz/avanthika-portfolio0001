import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import avatar from "@/assets/avatar.png";
import FloatingShapes from "./FloatingShapes";

interface IPhoneLandingProps {
  onEnter: () => void;
  onMusicChoice: (enabled: boolean) => void;
}

const IPhoneLanding = ({ onEnter, onMusicChoice }: IPhoneLandingProps) => {
  const [screenOn, setScreenOn] = useState(false);
  const [showMusicPrompt, setShowMusicPrompt] = useState(false);
  const [showNoMessage, setShowNoMessage] = useState(false);
  const leaveTimeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (leaveTimeoutRef.current) {
      window.clearTimeout(leaveTimeoutRef.current);
    }
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center gradient-pastel overflow-hidden"
      exit={{ opacity: 0, rotateY: -90, x: -120 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{ perspective: "1200px", transformStyle: "preserve-3d", transformOrigin: "left center" }}
      initial={false}
    >
      <FloatingShapes />

      {/* iPhone Frame */}
      <motion.div
        className="relative"
        initial={{ x: "100vw", rotate: 10, opacity: 0 }}
        animate={{ x: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
        onAnimationComplete={() => setScreenOn(true)}
      >
        {/* Apple logo behind phone */}
        <motion.div
          className="absolute -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[160px] sm:text-[200px] text-foreground/10 select-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          aria-hidden="true"
        >
          
        </motion.div>

        {/* Phone body */}
        <div className="relative w-[280px] h-[560px] sm:w-[320px] sm:h-[640px] bg-foreground/90 rounded-[3rem] p-3 shadow-2xl">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-foreground/90 rounded-b-2xl z-20" />

          {/* Screen */}
          <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden">
            <AnimatePresence>
              {screenOn && (
                <motion.div
                  className="absolute inset-0 gradient-pastel flex flex-col items-center justify-center p-6"
                  initial={{ opacity: 0, filter: "brightness(0)" }}
                  animate={{ opacity: 1, filter: "brightness(1)" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  {/* Avatar */}
                  <motion.div
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-primary-foreground/50 shadow-lg mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
                  >
                    <img
                      src={avatar}
                      alt="Avanthika"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  {/* Text */}
                  <motion.h1
                    className="font-pixel text-sm sm:text-base text-foreground mb-2 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                  >
                    Hi, I'm Avanthika 👋
                  </motion.h1>

                  <motion.p
                    className="text-xs text-muted-foreground text-center mb-6 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                  >
                    Product Designer •<br />
                    Web Designer •<br />
                    Creative Technologist
                  </motion.p>

                  {/* CTA */}
                  <motion.button
                    className="font-pixel text-[10px] sm:text-xs px-5 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowMusicPrompt(true)}
                  >
                    Know more about me →
                  </motion.button>

                  <AnimatePresence>
                    {showMusicPrompt && (
                      <motion.div
                        className="mt-4 w-full rounded-2xl bg-background/70 border border-foreground/10 p-3 text-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-[10px] sm:text-xs text-foreground mb-3">
                          I love music, do you?
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="font-pixel text-[10px] sm:text-xs px-3 py-2 rounded-full bg-primary text-primary-foreground"
                            onClick={() => {
                              onMusicChoice(true);
                              onEnter();
                            }}
                          >
                            Yes
                          </button>
                          <button
                            className="font-pixel text-[10px] sm:text-xs px-3 py-2 rounded-full bg-muted text-foreground"
                            onClick={() => {
                              onMusicChoice(false);
                              setShowNoMessage(true);
                              leaveTimeoutRef.current = window.setTimeout(() => {
                                onEnter();
                              }, 1300);
                            }}
                          >
                            No
                          </button>
                        </div>
                        {showNoMessage && (
                          <p className="mt-2 text-[10px] sm:text-xs text-muted-foreground">
                            Okay cool, continuing without music.
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Mini sparkles inside phone */}
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-primary/30"
                      style={{
                        top: `${20 + i * 20}%`,
                        left: `${15 + i * 20}%`,
                      }}
                      animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [0.8, 1.4, 0.8],
                      }}
                      transition={{
                        duration: 2 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-muted-foreground/30 rounded-full" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default IPhoneLanding;
