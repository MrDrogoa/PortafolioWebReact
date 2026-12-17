import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { getLenis, setLenis } from "@/utils/lenis";

export default function SmoothScroll() {
  const lenisRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    // Respeta la preferencia del usuario de reducir animaciones
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.08,            // Suavidad / inercia (0.06–0.12; más bajo = más "demora")
      wheelMultiplier: 0.9,  // Sensibilidad de la rueda del mouse (tipo "DPI")
      smoothWheel: true,     // Activo en mouse; mantiene el scroll táctil nativo en móviles
    });

    lenisRef.current = lenis;
    setLenis(lenis);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (getLenis() === lenis) {
        setLenis(null);
      }
    };
  }, []);

  // Reinicia el scroll al cambiar de ruta
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}