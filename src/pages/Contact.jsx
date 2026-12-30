import { motion, useReducedMotion } from "motion/react";
import {
  Mail,
  MapPin,
  Download,
  ArrowUpRight,
  Phone,
  Send,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const contacts = [
    {
      name: "Email",
      value: "saurabhdt123@gmail.com",
      link: "mailto:saurabhdt123@gmail.com",
      icon: Mail,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      name: "Phone",
      value: "+91 87675 79395",
      link: "tel:+918767579395",
      icon: Phone,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      name: "LinkedIn",
      value: "Saurabh Tiwari",
      link: "https://www.linkedin.com/in/saurabh-tiwari-49b1101b5/",
      icon: FaLinkedin,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      name: "GitHub",
      value: "saurabhtiwari12",
      link: "https://github.com/saurabhtiwari12",
      icon: FaGithub,
      color: "text-white",
      bg: "bg-white/10",
    },
    {
      name: "WhatsApp",
      value: "Start a conversation",
      link: "https://wa.me/918767579395",
      icon: FaWhatsapp,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      name: "Location",
      value: "Pune, Maharashtra, India",
      link: "https://www.google.com/maps/search/?api=1&query=Pune+Maharashtra+India",
      icon: MapPin,
      color: "text-rose-400",
      bg: "bg-rose-500/10",
    },
  ];

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative py-8 md:py-14 space-y-10"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64
        bg-violet-600/10 blur-[100px] rounded-full
        pointer-events-none" />

      {/* Heading */}
      <div className="relative">

        <p className="text-violet-400 font-mono mb-4">
          {"// GET IN TOUCH"}
        </p>

        <h1 className="text-5xl md:text-7xl font-bold
          tracking-tight">
          Let's <span className="gradient-text">Connect.</span>
        </h1>

        <div className="inline-flex items-center gap-3
          rounded-full border border-emerald-500/20
          bg-emerald-500/5 px-4 py-2 mt-6">

          <span className="relative flex h-2 w-2">
            <span className="motion-safe:animate-ping absolute
              h-full w-full rounded-full bg-emerald-400
              opacity-75" />

            <span className="relative rounded-full
              h-2 w-2 bg-emerald-400" />
          </span>

          <span className="text-emerald-400 text-sm">
            Open to Work
          </span>
        </div>

        <p className="text-zinc-400 mt-6 max-w-2xl
          leading-7 text-base md:text-lg">
          I'm a Computer Engineering graduate based in Pune,
          interested in software development, full-stack
          engineering and AI-powered applications.
        </p>

        <p className="text-zinc-400 mt-3 max-w-2xl leading-7">
          I'm currently exploring full-time opportunities and
          exciting collaborations. If you're hiring, working on
          an interesting project or simply want to connect,
          I'd love to hear from you.
        </p>

      </div>

      {/* Contact cards */}
      <div className="grid md:grid-cols-2 gap-5">

        {contacts.map((contact, index) => {
          const isExternal = contact.link.startsWith("https");

          return (
            <motion.a
              key={contact.name}
              href={contact.link}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              initial={
                reduceMotion ? false : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="group flex items-center gap-4
                rounded-2xl p-5 md:p-6 glass
                hover:border-violet-500/50
                hover:shadow-lg hover:shadow-violet-500/5
                transition-colors duration-300"
            >
              <div className={`${contact.bg} p-3 md:p-4
                rounded-xl shrink-0 transition-transform
                motion-safe:group-hover:scale-110`}>

                <contact.icon
                  size={25}
                  className={contact.color}
                />

              </div>

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-lg">
                  {contact.name}
                </h3>

                <p className="text-sm text-zinc-400 mt-1
                  [overflow-wrap:anywhere]">
                  {contact.value}
                </p>

              </div>

              <ArrowUpRight
                size={19}
                className="text-zinc-500 shrink-0
                  group-hover:text-violet-400
                  motion-safe:group-hover:translate-x-1
                  motion-safe:group-hover:-translate-y-1
                  transition-all"
              />
            </motion.a>
          );
        })}

      </div>

      {/* Resume section */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl
          border border-violet-500/20
          bg-violet-500/5 p-7 md:p-10"
      >
        <div className="absolute -top-20 -right-20
          w-64 h-64 bg-violet-500/10
          blur-[90px] rounded-full pointer-events-none" />

        <div className="relative">

          <p className="text-violet-400 font-mono text-sm mb-4">
            {"// CAREER OPPORTUNITIES"}
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            Let's build something together.
          </h2>

          <p className="text-zinc-400 mt-4 mb-7
            max-w-xl leading-7">
            Explore my technical skills, professional
            experience, education and projects through
            my resume, or reach out directly to discuss
            an opportunity.
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href="/resume.pdf"
              download="Saurabh_Tiwari_Resume.pdf"
              className="glow-button inline-flex items-center
                gap-3 bg-violet-600 hover:bg-violet-700
                px-6 py-3 rounded-xl font-medium"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="mailto:saurabhdt123@gmail.com?subject=Career%20Opportunity"
              className="inline-flex items-center gap-3
                border border-zinc-700 hover:border-violet-500
                hover:bg-violet-500/10 px-6 py-3
                rounded-xl transition"
            >
              <Send size={18} />
              Send Email
            </a>

          </div>

        </div>
      </motion.div>

    </motion.section>
  );
}