import React, { useState, useEffect } from "react";
import { ArrowUpIcon } from "@/components/icons/Icons";
import { getLenis } from "@/utils/lenis";
import "@/css/ModeLight/mainhome/MainModeLight.css";

function ButtonArrowUpComponents() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled past threshold
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  // Scroll to top smoothly (compatible con Lenis y evita desincronización)
  const scrollToTop = () => {
    const lenis = getLenis();

    if (lenis) {
      if (lenis.targetScroll === 0 && window.scrollY > 0) {
        lenis.targetScroll = window.scrollY;
        lenis.animatedScroll = window.scrollY;
      }

      lenis.scrollTo(0, {
        duration: 0.85,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        force: true,
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`group fixed bottom-5 md:bottom-12 right-6 md:right-8 lg:right-12 z-[90] p-1 cursor-pointer transition-all duration-300 ease-in-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-16 pointer-events-none"
      }`}
      aria-label="Volver arriba"
    >
      <span className="flex items-center justify-center px-2 md:px-3 py-2 rounded-full arrows-up transition-transform duration-300 ease-in-out lg:group-hover:-translate-y-2">
        <ArrowUpIcon className="text-lg md:text-xl lg:text-2xl icon-up" />
      </span>
    </button>
  );
}

export default ButtonArrowUpComponents;
