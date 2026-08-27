import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ip_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ip_cookie_consent", "accepted");
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("ip_cookie_consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 md:max-w-md z-50"
        >
          <div className="bg-card border border-border rounded-2xl p-5 shadow-2xl shadow-black/40">
            {/* Close */}
            <button
              onClick={handleDecline}
              className="absolute top-4 right-4 text-muted hover:text-white transition-colors"
            >
              <FiX size={18} />
            </button>

            {/* Icon + Text */}
            <div className="flex items-start gap-4 mb-4 pr-6">
              <div className="text-2xl flex-shrink-0">🍪</div>
              <div>
                <p className="text-white font-heading font-bold text-sm mb-1">
                  We use cookies
                </p>
                <p className="text-muted text-xs leading-relaxed">
                  We use cookies to enhance your browsing experience, analyse
                  site traffic, and personalise content. By clicking "Accept",
                  you consent to our use of cookies. Read our{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-primary hover:underline"
                    onClick={handleAccept}
                  >
                    Privacy Policy
                  </Link>{" "}
                  to learn more.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleAccept}
                className="flex-1 bg-primary text-dark text-xs font-bold py-2.5 rounded-full hover:bg-yellow-400 transition-colors"
              >
                Accept All
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 bg-white/5 border border-border text-muted text-xs font-medium py-2.5 rounded-full hover:text-white hover:border-white/20 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;