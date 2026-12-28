import { motion } from "motion/react";
import {
  Mail,
  MapPin,
  Download,
  ArrowUpRight,
  Code,
  Briefcase
} from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      name: "Email",
      value: "Your email address",
      link: "mailto:YOUR_EMAIL",
      icon: Mail,
    },
    {
      name: "LinkedIn",
      value: "Connect with me",
      link: "YOUR_LINKEDIN_URL",
      icon: Briefcase,
    },
    {
      name: "GitHub",
      value: "Explore my repositories",
      link: "YOUR_GITHUB_URL",
      icon: Code,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-10"
    >
      <div>
        <p className="text-violet-400 font-mono mb-3">
          Get in touch
        </p>

        <h1 className="text-5xl font-bold">
          Let's Connect
          <span className="text-violet-400">.</span>
        </h1>

        <p className="text-zinc-400 mt-5 max-w-xl">
          I'm currently open to job opportunities,
          collaborations and interesting conversations.
          Feel free to reach out!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {contacts.map((contact) => (
          <motion.a
            key={contact.name}
            href={contact.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="group flex items-center gap-4
              border border-zinc-800 rounded-2xl p-6
              bg-zinc-900/40 hover:border-violet-500/50
              transition-colors"
          >
            <div className="bg-violet-500/10 p-4 rounded-xl">
              <contact.icon className="text-violet-400" />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold">
                {contact.name}
              </h3>
              <p className="text-sm text-zinc-400 mt-1">
                {contact.value}
              </p>
            </div>

            <ArrowUpRight
              size={18}
              className="text-zinc-500 group-hover:text-violet-400"
            />
          </motion.a>
        ))}

        <div className="flex items-center gap-4 border
          border-zinc-800 rounded-2xl p-6 bg-zinc-900/40">

          <div className="bg-violet-500/10 p-4 rounded-xl">
            <MapPin className="text-violet-400" />
          </div>

          <div>
            <h3 className="font-semibold">Location</h3>
            <p className="text-sm text-zinc-400 mt-1">
              Maharashtra, India
            </p>
          </div>
        </div>
      </div>

      <div className="border border-zinc-800 rounded-2xl
        bg-zinc-900/40 p-8">

        <h2 className="text-2xl font-semibold">
          Interested in my profile?
        </h2>

        <p className="text-zinc-400 mt-3 mb-6">
          Download my resume to learn more about my
          qualifications, experience and technical skills.
        </p>

        <a
          href="/resume.pdf"
          download="Saurabh_Tiwari_Resume.pdf"
          className="inline-flex items-center gap-3
            bg-violet-600 hover:bg-violet-700
            px-6 py-3 rounded-lg transition"
        >
          <Download size={18} />
          Download Resume
        </a>
      </div>
    </motion.section>
  );
}