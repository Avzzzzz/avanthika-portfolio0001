import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

const categories = ["Product Design", "Web Design", "Vibe Coding", "Posters", "Random Sketching", "Miscellaneous"];

const projects = [
  { 
    title: "Stranger Things Based Ticket Booking App", 
    category: "Product Design", 
    tags: ["Figma", "UI/UX", "Mobile"], 
    desc: "A Stranger Things–inspired ticket booking app UI designed in Figma, focusing on immersive visuals, intuitive navigation, and a seamless booking experience that captures the show's dark, retro aesthetic.",
    image: "/stranger things.mp4",
    link: "https://www.figma.com/proto/omTp41bE44DV5GkBJEslqi/Untitled?node-id=5-6&p=f&t=SJsx3PN5rLSOrUZw-1&scaling=scale-down&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=1%3A4"
  },
  { 
    title: "Burger Menu", 
    category: "Product Design", 
    tags: ["Figma", "UI/UX"], 
    desc: "A burger menu UI with a smooth sliding animation, designed to enhance navigation while maintaining a clean, intuitive user experience.",
    image: "/figmaburger.mp4",
    link: "https://www.figma.com/proto/8K6TpXw6340plrh6v42454/Untitled?node-id=3-50&p=f&t=vp8nZmPXVZIiLKZy-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A3"
  },
  { 
    title: "Outfit Generator", 
    category: "Product Design", 
    tags: ["Figma", "UI/UX"], 
    desc: "An outfit generator app UI designed in Figma that helps users mix and match clothing items effortlessly through an intuitive and visually engaging interface.",
    image: "/outfitgenerator.mp4",
    link: "https://www.figma.com/design/4Aaz9YdfV53zA9dABvvwKJ/Untitled?node-id=5-140&t=gslSNCyBkPBVm8Tm-1"
  },
  { 
    title: "Photobooth App", 
    category: "Product Design", 
    tags: ["Figma", "UI/UX"], 
    desc: "A photobooth app UI designed in Figma that allows users to capture and share memorable moments with friends through an intuitive and visually engaging interface.",
    image: "/photobooth.mp4",
    link: "https://www.figma.com/proto/eML8JNi7Q6YLSHrQ25NeCz/Untitled?node-id=13-72&p=f&t=Kf5N5jB3p2BfUEtY-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1"},
  { 
    title: "Portfolio 2.0", 
    category: "Web Design", 
    tags: ["React", "Framer Motion", "Tailwind"], 
    desc: "A Netflix-inspired portfolio designed with a cinematic UI, bold typography, and smooth interactions to showcase projects in an engaging, binge-worthy experience.",
    image: "/portfolio.mp4",
    link: "https://tiny-fox-fb7bd6.netlify.app/"
  },
  { 
    title: "Jordan Website Redesign", 
    category: "Web Design", 
    tags: ["Figma,UI/UX"], 
    desc: "A Jordan website redesign concept created in Figma, featuring a sleek, modern layout that emphasizes product visuals and enhances user navigation for an immersive shopping experience.",
    image: "jordan.mp4",
    link: "https://www.figma.com/proto/ptAXuBV50UhmNaWoiv8dOV/Untitled?t=cNNGXNgWOUS6tJ08-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-2"
  },
  { 
    title: "Clothing Store Landing Page", 
    category: "Web Design", 
    tags: ["UI/UX", "CSS", "Responsive"], 
    desc: "A modern clothing store landing page designed to highlight collections, promotions, and product discovery with a clean layout and intuitive user flow.",
    image: "/clothingstore.jpeg",
    link: "https://www.figma.com/proto/L5CQQlGlIjyGJbBZ34okBi/Untitled?t=K6B3MLt0lbmnaQcq-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=9-239"
  },
   { 
    title: "HeartScene-Website for Kdrama Series Landing Page", 
    category: "Web Design", 
    tags: ["UI/UX", "CSS", "Responsive"], 
    desc: "A landing page for the Kdrama series HeartScene, designed to highlight key features and episodes with a clean layout and intuitive user flow.",
    image: "/kdrama.mp4",
    link: "https://www.figma.com/proto/arCE82mw24aM7J6KnD6edq/Untitled?node-id=1-2&p=f&t=IHnicOqpgroBolRV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
  },
  { 
    title: "LoveLink", 
    category: "Vibe Coding", 
    tags: ["ReactJs", "Creative Code"], 
    desc: "A romantic web app designed in Figma and built using React, featuring smooth interactions, responsive design, and an intuitive user experience. Deployed on Netlify for fast and seamless performance.",
    image: "/lovelink.jpeg",
    link: "https://rococo-bienenstitch-617fff.netlify.app/"
  },
  { 
    title: "Money Tracking App", 
    category: "Vibe Coding", 
    tags: ["Reactjs", "SupaBase", "Creative Code"], 
    desc: "A React-based personal finance web app that helps users track income, expenses, and budget at a glance with a clean, responsive UI. Built with React for interactive components and styled with modern CSS, and deployed on Netlify for fast and reliable performance.",
    image: "/money_tracking.mp4",
    link: "https://money-tracking000.netlify.app/"
  },
  { 
    title: "Resturant Menu Poster", 
    category: "Posters", 
    tags: ["Illustrator", "Canva", "Print"], 
    desc: "Resturant menu poster designed using Canva, featuring a clean layout, appetizing food imagery, and clear typography to entice customers and enhance the dining experience.",
    image: "food.png",
    link: "https://www.canva.com/design/DAGaGY0Wsds/TL5NDWpOqjGkW23kdKC8Jg/view?utm_content=DAGaGY0Wsds&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h8ac25c7014"
  },
  
  { 
    title: "Owl Illustration", 
    category: "Random Sketching", 
    tags: ["Hand-drawn", "Creative"], 
    desc: "A owl illustration that I drew for fun. It was a quick sketch with lot of flaws.",
    image: "sketching1.png",
    
  },
  { 
    title: "logo Design", 
    category: "Miscellaneous", 
    tags: ["Canva", "Fun"], 
    desc: "A Pink Aesthetic logo designed using canva for personal buisness.",
    image: "logo.png",
   
  },
  { 
    title: "Thankyou Card Set", 
    category: "Miscellaneous", 
    tags: ["Design", "Canva"], 
    desc: "A set of thank you cards designed using Canva, featuring elegant layouts, thoughtful typography, and customizable elements for a personal touch.",
    image: "1.png",
    link: "https://www.canva.com/design/DAGMs36Izjg/ExGLcfoQaonUsSuuavNBLw/view?utm_content=DAGMs36Izjg&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hf89d8813d5"
  },
];

const ProjectsSection = () => {
  const [active, setActive] = useState("Product Design");
  const filtered = projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 gradient-hero overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="font-pixel text-lg sm:text-xl text-center text-foreground mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects ✦
        </motion.h2>

        {/* Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-pixel text-[10px] px-4 py-2 rounded-full transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Square Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {filtered.map((project, i) => {
              const isVideo = project.image.endsWith(".mp4");

              return (
              <motion.div
                key={project.title}
                className="group relative h-64 rounded-xl overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px hsl(270 50% 65% / 0.2)",
                }}
              >
                {/* Background Media */}
                {isVideo ? (
                  <video
                    src={project.image}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content - Hidden by default, shown on hover */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Title & Link */}
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-pixel text-xs text-white leading-tight flex-1">
                      {project.title}
                    </h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-1.5 rounded-lg bg-primary/90 hover:bg-primary text-white transition-all hover:scale-110"
                      title="Visit project"
                    >
                      <ExternalLink size={16} strokeWidth={2.5} />
                    </a>
                  </div>

                  {/* Description & Tags at bottom */}
                  <div className="space-y-2">
                    <p className="text-white text-[10px] leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[8px] px-2 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Static title visible by default */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="font-pixel text-xs text-white leading-tight line-clamp-2">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;
