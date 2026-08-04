import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiHome, FiSearch, FiMic } from "react-icons/fi";
import Button from "@components/ui/Button";
import Container from "@components/ui/Container";

const NotFound = () => {
  return (
    <Container className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-[60vh] flex flex-col items-center justify-center text-center"
      >
        {/* Animated 404 */}
        <motion.div
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-9xl font-heading font-black mb-4"
        >
          <span className="gradient-text">4</span>
          <span className="text-white">0</span>
          <span className="gradient-text">4</span>
        </motion.div>

        {/* Mic Icon */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6"
        >
          <FiMic size={36} className="text-primary" />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-muted text-lg max-w-md mx-auto mb-10">
          Looks like this episode hasn't aired yet. The page you're looking
          for doesn't exist or has been moved.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/">
            <Button variant="primary" size="lg" className="gap-2">
              <FiHome size={18} />
              Go Home
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="outline" size="lg" className="gap-2">
              <FiSearch size={18} />
              Search
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {[
            { label: "Episodes", path: "/episodes" },
            { label: "Videos", path: "/videos" },
            { label: "Blog", path: "/blog" },
            { label: "Contact", path: "/contact" },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-muted text-sm hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </Container>
  );
};

export default NotFound;