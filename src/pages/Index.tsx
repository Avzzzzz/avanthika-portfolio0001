import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IPhoneLanding from "@/components/IPhoneLanding";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BiographySection from "@/components/BiographySection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const attemptPlay = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handlePause);
    };
  }, []);

  const handleMusicChoice = (enabled: boolean) => {
    setMusicEnabled(enabled);
    if (enabled) {
      attemptPlay();
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showLanding && (
          <IPhoneLanding
            onEnter={() => setShowLanding(false)}
            onMusicChoice={handleMusicChoice}
          />
        )}
      </AnimatePresence>

      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      {!showLanding && (
        <motion.div
          className="min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar />
          <main className="scrollbar-hide">
            <HeroSection />
            <BiographySection />
            <ProjectsSection />
            <BlogSection />
            <ContactSection />
          </main>
        </motion.div>
      )}

      {musicEnabled && !showLanding && (
        <div className="fixed bottom-4 right-4 z-50">
          <div className="flex items-center gap-2 rounded-full bg-background/80 border border-foreground/10 px-3 py-2 shadow-lg backdrop-blur">
            <span className="text-xs text-foreground">Music</span>
            <button
              className="text-xs px-3 py-1 rounded-full bg-primary text-primary-foreground"
              onClick={() => {
                if (!audioRef.current) {
                  return;
                }
                if (isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                } else {
                  attemptPlay();
                }
              }}
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Index;
