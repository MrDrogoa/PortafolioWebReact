import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CodeIcon } from "@/components/icons/Icons";

const LOADING_STEPS = [
  "Conectando con el servidor...",
  "Cargando detalles del proyecto...",
  "Preparando galería y tecnologías...",
];

const formatSlugLabel = (value) => {
  if (!value) return null;
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function ProjectLoadingSkeleton({ slug, categoria }) {
  const [stepIndex, setStepIndex] = useState(0);
  const projectLabel = formatSlugLabel(slug);
  const categoryLabel = formatSlugLabel(categoria);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="max-w-[1300px] m-auto px-4 lg:px-0 pt-8 md:pt-12 lg:pt-14 pb-16 theme-text"
    >
      {/* Banner interactivo de estado de carga */}
      <div className="mx-5 mb-10 rounded-xl border-2 theme-border theme-surface p-5 sm:p-6 shadow-sm transition-colors duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Ícono animado con anillo giratorio */}
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute inset-0 rounded-full border-2 border-[#FF6F61]/25" />
              <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#FF6F61] border-r-[#FFEA00] animate-spin motion-reduce:animate-none" />
              <CodeIcon className="text-xl text-[#FF6F61]" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-primary text-lg sm:text-xl font-bold theme-text truncate">
                  {projectLabel
                    ? `Cargando ${projectLabel}`
                    : "Cargando proyecto"}
                </h2>
                {categoryLabel && (
                  <span className="rounded-full border border-[#FF6F61]/40 bg-[#FF6F61]/10 px-2.5 py-0.5 font-secondary text-xs font-semibold text-[#FF6F61]">
                    {categoryLabel}
                  </span>
                )}
              </div>

              <p className="font-secondary text-sm opacity-75 mt-0.5 transition-opacity duration-300">
                {LOADING_STEPS[stepIndex]}
              </p>
            </div>
          </div>

          <Link
            to="/projects"
            className="self-start sm:self-center font-secondary text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg border theme-border hover:border-[#FF6F61] hover:text-[#FF6F61] transition-colors duration-200"
          >
            Volver a proyectos
          </Link>
        </div>

        {/* Barra de progreso indeterminada */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-current/10">
          <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-[#FF6F61] via-[#FFEA00] to-[#FF6F61] animate-project-loading-bar motion-reduce:animate-none" />
        </div>
      </div>

      {/* Skeleton del Header (mismo layout que PlantillaGeneral) */}
      <div className="px-5 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-3/5 space-y-4">
          <div className="h-10 sm:h-12 lg:h-14 w-3/4 mx-auto lg:mx-0 rounded-md bg-current/10 animate-pulse motion-reduce:animate-none" />
          <div className="space-y-2.5 pt-2">
            <div className="h-4 w-full rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-5/6 mx-auto lg:mx-0 rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-2/3 mx-auto lg:mx-0 rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-[#FF6F61]/80">
            <CodeIcon className="text-2xl" aria-hidden="true" />
            <span className="font-secondary font-semibold text-lg theme-text opacity-75">
              Tecnologías
            </span>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-10 w-10 md:h-12 md:w-12 rounded-lg bg-current/10 animate-pulse motion-reduce:animate-none hover:scale-105 hover:bg-[#FF6F61]/20 transition-all duration-200"
              />
            ))}
          </div>
          <div className="h-4 w-44 rounded bg-current/10 animate-pulse motion-reduce:animate-none mt-2" />
        </div>
      </div>

      {/* Skeleton de la primera sección de contenido */}
      <div className="mx-5 flex flex-col lg:flex-row justify-center items-center gap-7 md:gap-12 lg:gap-14 pt-10 md:pt-20">
        <div className="border-3 p-7 md:p-11 rounded-md w-full main-mode-card transition-transform duration-300 hover:-translate-y-1">
          <div className="h-7 w-1/2 mx-auto rounded bg-[#FF6F61]/25 animate-pulse motion-reduce:animate-none" />
          <div className="space-y-3 py-5">
            <div className="h-4 w-full rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-11/12 rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-4/5 rounded bg-current/10 animate-pulse motion-reduce:animate-none" />
          </div>
        </div>

        <div className="w-full">
          <div className="aspect-video w-full sm:w-130 m-auto lg:m-0 rounded-md bg-current/10 border theme-border/30 flex items-center justify-center animate-pulse motion-reduce:animate-none transition-transform duration-300 hover:-translate-y-1">
            <span className="font-secondary text-xs uppercase tracking-widest opacity-45">
              Vista previa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
