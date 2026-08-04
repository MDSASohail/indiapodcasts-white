import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import NProgress from "nprogress";

// Inject NProgress styles
const style = document.createElement("style");
style.textContent = `
  #nprogress .bar {
    background: #F5C518 !important;
    height: 3px !important;
    box-shadow: 0 0 10px #F5C518, 0 0 5px #F5C518;
  }
  #nprogress .peg {
    box-shadow: 0 0 10px #F5C518, 0 0 5px #F5C518 !important;
  }
  #nprogress .spinner-icon {
    border-top-color: #F5C518 !important;
    border-left-color: #F5C518 !important;
  }
`;
document.head.appendChild(style);

NProgress.configure({ showSpinner: false, speed: 400 });

const ProgressBar = () => {
  const location = useLocation();

  useEffect(() => {
    NProgress.start();
    const timer = setTimeout(() => NProgress.done(), 300);
    return () => {
      clearTimeout(timer);
      NProgress.done();
    };
  }, [location.pathname]);

  return null;
};

export default ProgressBar;