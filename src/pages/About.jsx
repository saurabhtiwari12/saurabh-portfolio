import { motion } from "motion/react";
import { GraduationCap, Briefcase, Code, User } from "lucide-react";

export default function About() {
  const skills = [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "JavaScript", "C++"],
    },
    {
      category: "Frontend Development",
      items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "Express.js", "MongoDB", "MySQL"],
    },
    {
      category: "Tools & Technologies",
      items: ["Git", "GitHub", "VS Code", "REST APIs"],
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-12"
    >
      {/* Page heading */}
      <div>
        <p className="text-violet-400 font-mono mb-3">
          Get to know me
        </p>

        <h1 className="text-5xl font-bold">
          About Me<span className="text-violet-400">.</span>
        </h1>

        <p className="text-zinc-400 mt-4">
          My background, experience and technical expertise.
        </p>
      </div>

      {/* Introduction */}
      <div className="border border-zinc-800 bg-zinc-900/40
        rounded-2xl p-6 md:p-8">

        <h2 className="flex items-center gap-3 text-2xl font-semibold mb-5">
          <User className="text-violet-400" />
          Who I Am
        </h2>

        <p className="text-zinc-400 leading-8">
          I'm Saurabh Tiwari, a Computer Engineering graduate
          with a strong interest in software development and
          emerging technologies. I enjoy developing applications,
          solving challenging problems, and continuously improving
          my technical skills.
        </p>

        <p className="text-zinc-400 leading-8 mt-4">
          I am currently exploring opportunities where I can
          contribute my skills, collaborate with experienced
          developers, and grow as a software engineer.
        </p>
      </div>

      {/* Education and Experience */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="border border-zinc-800 bg-zinc-900/40
          rounded-2xl p-6">

          <h2 className="flex items-center gap-3 text-2xl font-semibold mb-6">
            <GraduationCap className="text-violet-400" />
            Education
          </h2>

          <p className="text-violet-400 text-sm">
            2022 – 2026
          </p>

          <h3 className="text-xl font-semibold mt-3">
            B.Tech in Computer Engineering
          </h3>

          <p className="text-zinc-400 mt-2">
            GH Raisoni College of Engineering and Management, Pune
          </p>

          <p className="text-zinc-400 mt-4">
            CGPA: 7.63
          </p>
        </div>

        <div className="border border-zinc-800 bg-zinc-900/40
          rounded-2xl p-6">

          <h2 className="flex items-center gap-3 text-2xl font-semibold mb-6">
            <Briefcase className="text-violet-400" />
            Experience
          </h2>

          <p className="text-violet-400 text-sm">
            June 2025 – November 2025
          </p>

          <h3 className="text-xl font-semibold mt-3">
            Frontend Developer Intern
          </h3>

          <p className="text-zinc-400 mt-2">
            Enorvia Global Pvt. Ltd.
          </p>

          <p className="text-zinc-400 mt-4 leading-relaxed">
            Worked on responsive web interfaces, API integration,
            and frontend application development.
          </p>
        </div>

      </div>

      {/* Technical Skills */}
      <div>
        <h2 className="flex items-center gap-3 text-2xl font-semibold mb-6">
          <Code className="text-violet-400" />
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <motion.div
              key={skill.category}
              whileHover={{ y: -5 }}
              className="border border-zinc-800
                hover:border-violet-500/50 transition-colors
                bg-zinc-900/40 rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-4">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-2 text-sm rounded-lg
                      bg-zinc-800 text-zinc-300
                      hover:text-violet-400 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}