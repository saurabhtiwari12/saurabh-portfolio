import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Mail, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const socials = [
    {
      name: "GitHub",
      icon: FaGithub,
      link: "https://github.com/saurabhtiwari12",
      color: "hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/saurabh-tiwari-49b1101b5/",
      color: "hover:text-blue-400",
    },
    {
      name: "Email",
      icon: Mail,
      link: "mailto:saurabhdt123@gmail.com",
      color: "hover:text-violet-400",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      link: "https://wa.me/918767579395",
      color: "hover:text-green-400",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "instant" : "smooth",
    });
  };

  return (
    <footer className="border-t border-white/10
      mt-16 bg-black/10">

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row
          items-center justify-between gap-7">

          {/* Branding */}
          <div className="text-center md:text-left">

            <Link to="/" className="text-2xl font-bold">
              saurabh<span className="text-violet-400">.dev</span>
            </Link>

            <p className="text-zinc-400 text-sm mt-3">
              Software Developer · Pune, India
            </p>

          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">

            {socials.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target={
                  social.link.startsWith("https")
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className={`p-3 rounded-xl
                  border border-zinc-800
                  text-zinc-400 ${social.color}
                  hover:border-violet-500/40
                  hover:bg-violet-500/10
                  motion-safe:hover:-translate-y-1
                  transition-all duration-300`}
              >
                <social.icon size={20} />
              </a>
            ))}

          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm
              text-zinc-400 hover:text-violet-400
              transition cursor-pointer"
          >
            Back to top
            <ArrowUp size={17} />
          </button>

        </div>

        <div className="border-t border-white/10 mt-8 pt-6
          flex flex-col md:flex-row items-center
          justify-between gap-3 text-sm text-zinc-500
          text-center">

          <p>
            &copy; {new Date().getFullYear()} Saurabh Tiwari.
            All rights reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="text-violet-400">
              Saurabh Tiwari
            </span>
          </p>

        </div>

      </div>
    </footer>
  );
}