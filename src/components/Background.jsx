import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

export default function Background() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () =>
      window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y, reducedMotion]);

  const background = useMotionTemplate`
    radial-gradient(
      500px circle at ${x}px ${y}px,
      rgba(139, 92, 246, 0.12),
      transparent 80%
    )
  `;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">

      <div className="absolute inset-0 bg-[#09090b]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Cursor glow */}
      <motion.div
        className="absolute inset-0"
        style={{ background }}
      />

      {/* Ambient glow */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                x: [0, 100, 0],
                y: [0, 60, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 right-0 w-[400px]
          h-[400px] rounded-full bg-violet-600/10
          blur-[150px]"
      />

      <div className="absolute bottom-0 left-0 w-[350px]
        h-[350px] rounded-full bg-blue-600/10
        blur-[150px]" />

    </div>
  );
}