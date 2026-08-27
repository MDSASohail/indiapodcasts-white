import { motion } from "framer-motion";
import Container from "./Container";

const SectionWrapper = ({
  children,
  className = "",
  containerClassName = "",
  id = "",
}) => {
  return (
    <motion.section
      id={id || undefined}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`py-20 ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </motion.section>
  );
};

export default SectionWrapper;