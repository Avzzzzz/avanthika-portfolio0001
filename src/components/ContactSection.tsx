import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Briefcase } from "lucide-react";
import emailjs from "@emailjs/browser";
import FloatingShapes from "./FloatingShapes";

const emailServiceId = "service_7ammt2f";
const emailTemplateId = "template_l06rxq8";
const emailPublicKey = "skHUfD9Gytiu4_JNk";

const ContactSection = () => {
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    place: "",
    email: "",
    phone: "",
    work_details: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") {
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        emailServiceId,
        emailTemplateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          place: formData.place,
          work_details: formData.work_details,
        },
        { publicKey: emailPublicKey }
      );
      setStatus("success");
      setFormData({ name: "", place: "", email: "", phone: "", work_details: "" });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 gradient-contact overflow-hidden">
      <FloatingShapes />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.h2
          className="font-pixel text-lg sm:text-xl text-foreground mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let's work together ✨
        </motion.h2>

        <motion.p
          className="text-muted-foreground text-sm mb-10 max-w-md mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Whether you have a project idea, want to collaborate, or just say hi — I'd love to hear from you. Let's create something beautiful together.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.a
            href="mailto:hestia0101code@gmail.com"
            className="inline-flex items-center gap-2 font-pixel text-xs px-6 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail size={14} />
            Email Me
          </motion.a>
          <motion.button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2 font-pixel text-xs px-6 py-3 rounded-full glass-card text-foreground hover:bg-primary/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Briefcase size={14} />
            Work With Me
          </motion.button>
        </motion.div>

        {showForm && (
          <motion.form
            className="glass-card p-6 rounded-2xl text-left max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-muted-foreground">Name</span>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg px-3 py-2 text-xs bg-white/70 text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-muted-foreground">Place</span>
                <input
                  name="place"
                  value={formData.place}
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="City or location"
                  className="w-full rounded-lg px-3 py-2 text-xs bg-white/70 text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-muted-foreground">Email</span>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full rounded-lg px-3 py-2 text-xs bg-white/70 text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-muted-foreground">Phone</span>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  required
                  placeholder="+91 12345 67890"
                  className="w-full rounded-lg px-3 py-2 text-xs bg-white/70 text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="font-pixel text-[10px] text-muted-foreground">Work details</span>
                <textarea
                  name="work_details"
                  value={formData.work_details}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Tell me what you want to build"
                  className="w-full rounded-lg px-3 py-2 text-xs bg-white/70 text-foreground placeholder:text-muted-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 font-pixel text-xs px-6 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Submit"}
              </button>
              {status === "success" && (
                <span className="text-[10px] text-foreground">Thanks! I will get back soon.</span>
              )}
              {status === "error" && (
                <span className="text-[10px] text-red-500">Something went wrong. Try again.</span>
              )}
            </div>
          </motion.form>
        )}

        {/* Social icons */}
        <motion.div
          className="flex justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/avanthika-rajesh/", icon: "in" },
            { label: "Github", href: "https://github.com/Avzzzzz", icon: "GH" },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center font-pixel text-[9px] text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              whileHover={{ y: -3 }}
              aria-label={s.label}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.p
          className="mt-16 text-[10px] text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          Crafted with ✨ by Avanthika • 2026
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
