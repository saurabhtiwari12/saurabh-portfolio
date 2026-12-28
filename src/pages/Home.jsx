import { motion } from "motion/react";
import TechStack from "../components/TechStack";
import BentoGrid from "../components/BentoGrid";
import TypingText from "../components/TypingText";
import { Code, Briefcase, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (<>
    <section className="relative min-h-[75vh] flex items-center">

      {/* Background glow */}
      <div className="absolute top-10 right-0 w-72 h-72
        bg-violet-600/15 blur-[120px] rounded-full
        pointer-events-none" />

      <div className="relative w-full grid md:grid-cols-2
        items-center gap-12">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2
            border border-zinc-800 rounded-full px-4 py-2
            text-sm text-zinc-400 mb-8">

            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute h-full
                w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative rounded-full
                h-2 w-2 bg-green-500" />
            </span>

            Open to opportunities
          </div>

          <p className="text-violet-400 font-mono mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight gradient-text">
                Saurabh Tiwari.
            </h1>

          <h2 className="text-2xl md:text-3xl mt-5 min-h-[40px]">
                <TypingText />
          </h2>

          <p className="text-zinc-400 leading-relaxed mt-6">
            Computer Engineering graduate passionate about
            building impactful software, learning new
            technologies and solving real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/projects"
              className="flex items-center gap-2 bg-violet-600
                hover:bg-violet-700 px-6 py-3 rounded-lg transition"
            >
              View Projects <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="border border-zinc-700
                hover:bg-zinc-800 px-6 py-3 rounded-lg transition"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex gap-6 mt-8 text-zinc-400">
            <Code size={23} />
            <Briefcase size={23} />
            <Mail size={23} />
          </div>
        </motion.div>

        {/* Profile photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <div className="absolute -inset-2 bg-gradient-to-br
              from-violet-600 to-blue-600 rounded-3xl
              blur-xl opacity-25" />

            <img
              src="/profile.jpeg"
              alt="Saurabh Tiwari"
              className="relative w-64 h-72 md:w-80 md:h-96
                object-cover rounded-3xl border border-zinc-700"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
    

      <TechStack />
      <BentoGrid />
    </>
  );
}