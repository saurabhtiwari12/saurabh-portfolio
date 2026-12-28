import {
  SiReact,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiCplusplus,
} from "react-icons/si";

import { FaJava, FaCss3Alt } from "react-icons/fa";

const technologies = [
  { name: "Java", icon: FaJava, color: "#ED8B00" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
];

export default function TechStack() {
  return (
    <section className="py-12">
      <p className="text-center text-violet-400 font-mono text-sm mb-3">
        MY TOOLKIT
      </p>

      <h2 className="text-3xl font-bold text-center mb-10">
        Technologies I Work With
      </h2>

      <div className="marquee-container">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              className="marquee-group"
              aria-hidden={group === 1}
            >
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="flex flex-col items-center justify-center
                    gap-3 w-28 h-28 shrink-0 rounded-xl
                    border border-zinc-800 bg-zinc-900/50
                    hover:border-violet-500/50 transition-colors"
                >
                  <tech.icon
                    size={36}
                    style={{ color: tech.color }}
                  />

                  <span className="text-xs text-zinc-400">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}