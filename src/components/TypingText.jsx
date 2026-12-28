import { useEffect, useState } from "react";

const roles = [
  "Software Developer",
  "Full Stack Developer",
  "Problem Solver",
  "Technology Enthusiast",
];

export default function TypingText() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];

    let speed = deleting ? 40 : 90;

    if (!deleting && text === current) {
      speed = 1800;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          current.substring(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, index, deleting]);

  return (
    <span className="text-zinc-300">
      {text}
      <span className="text-violet-400 animate-pulse">|</span>
    </span>
  );
}