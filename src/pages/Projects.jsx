import { motion, useReducedMotion } from "motion/react";
import {
  Shield,
  ArrowUpRight,
  Activity,
  Brain,
  Network,
  Lock,
  CheckCircle,
  Code,
  Database,
  Cpu,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const technologies = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "Scikit-learn",
  "FastAPI",
  "Docker",
  "Socket.IO",
  "Scapy",
  "Tailwind CSS",
];

const features = [
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Live packet capture and network flow analysis.",
  },
  {
    icon: Brain,
    title: "AI Threat Detection",
    description: "Random Forest classification of network traffic.",
  },
  {
    icon: Network,
    title: "Device Monitoring",
    description: "Traffic analysis for connected hotspot devices.",
  },
  {
    icon: Lock,
    title: "Zero Trust Evaluation",
    description: "Behaviour-based trust scoring for IP addresses.",
  },
];

const metrics = [
  {
    value: "98.817%",
    label: "Test Accuracy",
    icon: Brain,
  },
  {
    value: "2.82M+",
    label: "Records Processed",
    icon: Database,
  },
  {
    value: "3",
    label: "Models Compared",
    icon: Cpu,
  },
];

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-8 md:py-14">

      {/* Page heading */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <p className="text-violet-400 font-mono mb-4">
          {"// MY WORK"}
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          My <span className="gradient-text">Projects.</span>
        </h1>

        <p className="text-zinc-400 mt-5 max-w-2xl leading-relaxed">
          A collection of applications I've built through hands-on
          work in full-stack development, machine learning and
          cybersecurity.
        </p>
      </motion.div>

      {/* Featured project */}
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative glass rounded-3xl overflow-hidden
          p-6 md:p-10 hover:border-violet-500/40
          transition-colors duration-500"
      >
        {/* Background glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96
          bg-violet-600/15 blur-[120px] rounded-full
          pointer-events-none" />

        <div className="relative">

          {/* Project label */}
          <div className="flex flex-wrap items-center
            justify-between gap-4 mb-8">

            <span className="inline-flex items-center gap-2
              rounded-full border border-violet-500/30
              bg-violet-500/10 text-violet-300
              px-4 py-2 text-xs font-medium tracking-wider">

              <Shield size={15} />
              FEATURED PROJECT
            </span>

            <span className="flex items-center gap-2
              text-emerald-400 text-sm">

              <span className="relative flex h-2 w-2">
                <span className="motion-safe:animate-ping absolute
                  h-full w-full rounded-full
                  bg-emerald-400 opacity-75" />

                <span className="relative rounded-full
                  h-2 w-2 bg-emerald-400" />
              </span>

              Live Demo Available
            </span>
          </div>

          {/* Project details */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>
              <div className="flex items-center gap-4 mb-5">

                <div className="p-3 rounded-2xl
                  bg-violet-500/10 border border-violet-500/20">
                  <Shield className="text-violet-400" size={34} />
                </div>

                <h2 className="text-4xl md:text-5xl
                  font-bold tracking-tight">
                  Aegis <span className="text-violet-400">AI</span>
                </h2>

              </div>

              <h3 className="text-lg font-medium text-zinc-200 mb-5">
                AI-Driven Next-Generation Firewall
              </h3>

              <p className="text-zinc-400 leading-7 mb-4">
                I built Aegis AI to monitor network traffic, identify
                suspicious behaviour and help administrators make
                informed security decisions using machine learning.
              </p>

              <p className="text-zinc-400 leading-7 mb-4">
                The platform combines a Python packet-capture agent
                with a MERN dashboard to monitor laptop and hotspot
                traffic, evaluate IP trust scores, manage firewall
                policies and generate security reports.
              </p>

              <p className="text-zinc-400 leading-7">
                After comparing three machine learning algorithms,
                I selected Random Forest, which achieved{" "}
                <span className="text-violet-300 font-semibold">
                  98.817% accuracy
                </span>{" "}
                on 100,000 offline test flows from the CICIDS2017
                dataset.
              </p>

            </div>

            {/* Model performance panel */}
            <div className="rounded-2xl border border-white/10
              bg-black/30 p-6 md:p-8">

              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Activity size={20} className="text-violet-400" />
                  <h3 className="font-semibold">
                    Model Performance
                  </h3>
                </div>

                <span className="text-xs text-zinc-400">
                  Offline Test
                </span>
              </div>

              {/* Accuracy ring */}
              <div className="flex justify-center mb-8">

                <div className="relative w-48 h-48">

                  <svg
                    viewBox="0 0 160 160"
                    className="w-full h-full -rotate-90"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="aegisGradient">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>

                    <circle
                      cx="80"
                      cy="80"
                      r="68"
                      stroke="#27272a"
                      strokeWidth="10"
                      fill="none"
                    />

                    <motion.circle
                      cx="80"
                      cy="80"
                      r="68"
                      stroke="url(#aegisGradient)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      fill="none"
                      initial={reduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 0.98817 }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.8,
                        ease: "easeOut",
                      }}
                    />
                  </svg>

                  <div className="absolute inset-0 flex
                    flex-col items-center justify-center">

                    <span className="font-bold text-3xl">
                      98.817%
                    </span>

                    <span className="text-zinc-400 text-sm mt-1">
                      Accuracy
                    </span>

                  </div>

                </div>
              </div>

              {/* Performance bars */}
              <div className="space-y-5">

                {[
                  {
                    name: "Precision",
                    value: 96.1661,
                    color: "bg-violet-500",
                  },
                  {
                    name: "Recall",
                    value: 98.6399,
                    color: "bg-cyan-400",
                  },
                  {
                    name: "F1 Score",
                    value: 97.3873,
                    color: "bg-emerald-400",
                  },
                ].map((item) => (

                  <div key={item.name}>

                    <div className="flex justify-between
                      text-sm mb-2">

                      <span className="text-zinc-400">
                        {item.name}
                      </span>

                      <span>
                        {item.value.toFixed(2)}%
                      </span>

                    </div>

                    <div className="h-2 bg-zinc-800
                      rounded-full overflow-hidden">

                      <motion.div
                        className={`h-full rounded-full ${item.color}`}
                        initial={reduceMotion ? false : { width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{
                          duration: reduceMotion ? 0 : 1.5,
                          ease: "easeOut",
                        }}
                      />

                    </div>
                  </div>

                ))}

              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid sm:grid-cols-3 gap-4 mt-10">

            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10
                  bg-white/[0.025] p-5"
              >
                <metric.icon
                  size={22}
                  className="text-violet-400 mb-4"
                />

                <h3 className="text-3xl font-bold">
                  {metric.value}
                </h3>

                <p className="text-zinc-400 text-sm mt-2">
                  {metric.label}
                </p>
              </div>
            ))}

          </div>

          {/* Features */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-5">
              Key Features
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">

              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 p-5 rounded-xl
                    border border-white/5 bg-white/[0.02]
                    hover:bg-violet-500/5
                    hover:border-violet-500/30 transition"
                >
                  <feature.icon
                    size={23}
                    className="text-violet-400 shrink-0 mt-1"
                  />

                  <div>
                    <h4 className="font-medium">
                      {feature.title}
                    </h4>

                    <p className="text-zinc-400 text-sm mt-2
                      leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          </div>

          {/* Technology badges */}
          <div className="mt-10">

            <h3 className="flex items-center gap-2
              text-xl font-semibold mb-5">

              <Code className="text-violet-400" size={22} />
              Technologies Used
            </h3>

            <div className="flex flex-wrap gap-3">

              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full text-sm
                    border border-zinc-700 bg-zinc-900/60
                    text-zinc-300 hover:text-violet-300
                    hover:border-violet-500/50 transition"
                >
                  {tech}
                </span>
              ))}

            </div>
          </div>

          {/* Interactive demo explanation */}
          <div className="mt-10 rounded-2xl p-5
            bg-violet-500/5 border border-violet-500/20">

            <h3 className="flex items-center gap-2
              text-violet-300 font-semibold mb-3">

              <CheckCircle size={19} />
              Try the Interactive AI Demo
            </h3>

            <p className="text-zinc-400 text-sm leading-7">
              Test the trained AI model against 3,524 recorded
              network traffic samples, including normal browsing,
              DDoS, port scanning and brute-force scenarios.
              Watch predictions appear and compare them with
              the original traffic labels. No installation or
              access to your personal network is required.
            </p>

          </div>

          {/* Project buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="https://aegis-ai-demo-nine.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-button inline-flex items-center
                justify-center gap-2 px-6 py-3 rounded-xl
                bg-violet-600 hover:bg-violet-700
                font-medium"
            >
              Live Demo
              <ArrowUpRight size={19} />
            </a>

            <a
              href="https://github.com/saurabhtiwari12/Aegis-AI-Firewall"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center
                gap-2 px-6 py-3 rounded-xl border border-zinc-700
                hover:bg-zinc-800 hover:border-zinc-500
                transition font-medium"
            >
              <FaGithub size={20} />
              View Source Code
            </a>

          </div>

        </div>
      </motion.article>

    </section>
  );
}
