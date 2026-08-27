import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiArrowRight } from "react-icons/fi";
import toast from "react-hot-toast";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

import api from "@utils/api";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!email) return;

  //   setLoading(true);
  //   // Will connect to API later
  //   setTimeout(() => {
  //     toast.success("Thank you for subscribing!");
  //     setEmail("");
  //     setLoading(false);
  //   }, 1000);
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!email) return;
  setLoading(true);
  try {
    await api.post("/subscribers/subscribe", { email });
    toast.success("Thank you for subscribing!");
    setEmail("");
  } catch (err) {
    toast.error(err.response?.data?.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <SectionWrapper id="newsletter">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-primary/20 via-card to-card border border-primary/30 rounded-3xl p-10 md:p-16 text-center overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-primary/20 border border-primary/40 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiMail size={28} className="text-primary" />
            </div>

            <h2 className="section-title text-white mb-4">
              Stay in the{" "}
              <span className="gradient-text">Loop</span>
            </h2>
            <p className="text-muted text-lg max-w-lg mx-auto mb-8">
              Subscribe to get the latest episodes, blogs, and updates from
              IndiaPodcasts delivered to your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-dark border border-border rounded-full px-5 py-3.5 text-white placeholder-muted focus:outline-none focus:border-primary text-sm"
              />
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2 whitespace-nowrap disabled:opacity-60"
              >
                {loading ? "Subscribing..." : "Subscribe"}
                {!loading && <FiArrowRight size={16} />}
              </motion.button>
            </form>

            <p className="text-muted text-xs mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </Container>
    </SectionWrapper>
  );
};

export default NewsletterSection;