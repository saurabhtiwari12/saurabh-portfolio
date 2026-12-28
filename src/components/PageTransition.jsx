import { motion, useReducedMotion } from "motion/react";

export default function PageTransition({ children }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -15 }}
      transition={{ duration: reducedMotion ? 0 : 0.3 }}
    >
      {children}
    </motion.div>
  );
}