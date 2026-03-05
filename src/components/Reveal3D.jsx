import { motion } from "framer-motion";

export const Reveal3D = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, rotateX: 90, y: 50 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay: delay, 
        type: "spring", 
        stiffness: 100,
        damping: 20
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
};