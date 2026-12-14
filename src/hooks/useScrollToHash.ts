import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router doesn't scroll to an #anchor on navigation (same page or cross-page)
// the way a normal browser link does, so we do it ourselves.
export const useScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [location]);
};
