import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
{
  title: "Why Pixel Fonts Still Slap in 2026",
  desc: "Exploring the resurgence of retro typography in modern UI design and why nostalgia continues to influence digital aesthetics and branding.",
  date: "Feb 2026",
  link: "https://dev.to/hestia_00/why-pixel-fonts-still-slap-in-2026-5bjo"
},

  {
  title: "Wall of Shame: The Hidden Dangers of Public Wi-Fi",
  desc: "How rogue access points and phishing portals steal credentials — and how to protect yourself from man-in-the-middle attacks.",
  date: "Nov 2021",
  link: "https://dev.to/hestia_00/wall-of-shame-18a3"
},

 {
  title: "Blockchain Basics: How Decentralized Ledgers Work",
  desc: "A beginner-friendly explanation of blockchain technology — how blocks of data are linked, secured with cryptography, and maintained by distributed networks to enable transparent, tamper-resistant systems.", 
  date: "Nov 2021",
  link: "https://dev.to/hestia_00/blockchain-3i04"
}

];

const BlogSection = () => {
  return (
    <section id="blog" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="font-pixel text-lg sm:text-xl text-center text-foreground mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Blog ✦
        </motion.h2>

        <div className="space-y-5">
          {posts.map((post, i) => (
            <motion.a
              key={post.title}
              href={post.link}
              target={post.link === "#" ? undefined : "_blank"}
              rel={post.link === "#" ? undefined : "noopener noreferrer"}
              className="glass-card p-5 rounded-xl cursor-pointer group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{
                x: 6,
                boxShadow: "0 8px 30px hsl(270 50% 65% / 0.1)",
              }}
            >
              <div className="flex-1">
                <p className="font-pixel text-[10px] text-primary mb-1">{post.date}</p>
                <h3 className="font-pixel text-xs text-foreground mb-1 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {post.desc}
                </p>
              </div>
              <ArrowRight
                size={16}
                className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
