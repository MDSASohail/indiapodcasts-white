import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import useScrollToHash from "@hooks/useScrollToHash";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useScrollToHash();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;