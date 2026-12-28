import { motion } from "framer-motion";

function Fade({ children, bottom, left, right }) {
  const initial = {
    opacity: 0,
    x: left ? -30 : right ? 30 : 0,
    y: bottom ? 30 : 0,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7 }}
    >
      {children}
    </motion.div>
  );
}

export default Fade;
