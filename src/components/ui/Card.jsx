import { motion } from "framer-motion";

const Card = ({
  children,
  className = "",
  hover = true,
  onClick,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`bg-card border border-border rounded-2xl overflow-hidden ${
        hover ? "cursor-pointer hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10" : ""
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;