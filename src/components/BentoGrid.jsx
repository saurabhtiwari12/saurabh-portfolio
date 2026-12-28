import { motion } from "motion/react";
import {
  Code,
  GraduationCap,
  MapPin,
  Download,
  Terminal,
} from "lucide-react";

import TiltCard from "./TiltCard";

export default function BentoGrid() {
  return (
    <section className="py-12">
      <p className="text-violet-400 font-mono text-sm mb-3">
        A LITTLE MORE ABOUT ME
      </p>

      <h2 className="text-3xl font-bold mb-8">
        Beyond the Code
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="md:col-span-2">
          <TiltCard className="p-7 min-h-52">
            <Code className="text-violet-400 mb-5" size={30} />

            <h3 className="text-2xl font-bold mb-3">
              Building Digital Experiences
            </h3>

            <p className="text-zinc-400 leading-relaxed">
              I enjoy turning ideas into functional software
              and creating applications that combine clean
              design with efficient engineering.
            </p>
          </TiltCard>
        </div>

        <TiltCard className="p-7">
          <MapPin className="text-violet-400 mb-5" size={30} />

          <h3 className="text-xl font-bold">
            Based in India
          </h3>

          <p className="text-zinc-400 mt-3">
            Open to relocation and remote opportunities.
          </p>
        </TiltCard>

        <TiltCard className="p-7">
          <GraduationCap
            className="text-violet-400 mb-5"
            size={30}
          />

          <h3 className="text-xl font-bold">
            Computer Engineer
          </h3>

          <p className="text-zinc-400 mt-3">
            B.Tech · 2022–2026
          </p>
        </TiltCard>

        <TiltCard className="p-7">
          <Terminal className="text-violet-400 mb-5" size={30} />

          <h3 className="text-xl font-bold">
            Always Learning
          </h3>

          <div className="font-mono text-sm mt-4 text-green-400">
            <p>$ npm run learn</p>

            <p className="text-zinc-500 mt-2">
              Learning in progress...
            </p>

            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            >
              _
            </motion.span>
          </div>
        </TiltCard>

        <TiltCard className="p-7">
          <Download className="text-violet-400 mb-5" size={30} />

          <h3 className="text-xl font-bold">
            My Resume
          </h3>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2
              mt-5 text-violet-400 hover:text-violet-300"
          >
            Download CV <Download size={16} />
          </a>
        </TiltCard>

      </div>
    </section>
  );
}