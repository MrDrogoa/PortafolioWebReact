import React from "react";
import { Link } from "react-router-dom";
import { IoRefresh, IoHomeOutline } from "react-icons/io5";
import { CodeIcon } from "@/components/icons/Icons";
import ButtonComponents from "@/components/buttons/ButtonComponents";

const formatSlugLabel = (value) => {
  if (!value) return null;
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function ProjectNotFoundCard({
  slug,
  categoria,
  id,
  onRetry,
}) {
  const projectLabel = formatSlugLabel(slug) || (id ? `#${id}` : null);
  const categoryLabel = formatSlugLabel(categoria);

  return (
    <section
      role="alert"
      className="max-w-[1300px] m-auto px-4 py-12 md:py-20 lg:py-24 theme-text"
    >
      <div className="mx-auto max-w-3xl">
        {/* Ventana rectangular dinámica */}
        <div className="group border-3 main-mode-card theme-surface rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
          {/* Barra superior tipo ventana */}
          <div className="flex items-center justify-between px-5 py-3 border-b theme-border/40 bg-current/[0.03]">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6F61]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFEA00]" />
              <span className="h-2.5 w-2.5 rounded-full bg-current/25" />
            </div>

            <span className="font-secondary text-xs font-semibold uppercase tracking-widest opacity-70">
              Error 404 · Proyecto no encontrado
            </span>
          </div>

          {/* Cuerpo rectangular en 2 columnas (horizontal en desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Bloque visual izquierdo */}
            <div className="md:col-span-4 flex flex-col items-center justify-center gap-3 p-7 md:p-8 border-b md:border-b-0 md:border-r theme-border/30 bg-current/[0.02]">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FF6F61]/40 bg-[#FF6F61]/10 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                <CodeIcon
                  className="text-3xl text-[#FF6F61]"
                  aria-hidden="true"
                />
              </div>
              <p className="font-primary text-4xl font-extrabold tracking-tight text-[#FF6F61]">
                404
              </p>
              {categoryLabel && (
                <span className="rounded-full border border-[#FF6F61]/40 bg-[#FF6F61]/10 px-3 py-0.5 font-secondary text-xs font-semibold text-[#FF6F61]">
                  {categoryLabel}
                </span>
              )}
            </div>

            {/* Contenido y acciones a la derecha */}
            <div className="md:col-span-8 p-7 md:p-9 flex flex-col justify-between gap-6 text-center md:text-left">
              <div className="space-y-2.5">
                <h2 className="font-primary text-2xl sm:text-3xl font-extrabold main-mode-title">
                  Proyecto no encontrado
                </h2>
                <p className="font-secondary text-sm sm:text-base main-mode-paragraph leading-relaxed">
                  {projectLabel ? (
                    <>
                      No pudimos encontrar el proyecto{" "}
                      <span className="font-semibold theme-text">
                        &ldquo;{projectLabel}&rdquo;
                      </span>
                      . Puede que haya cambiado de ruta o ya no esté disponible.
                    </>
                  ) : (
                    "El proyecto que buscas no existe, cambió de dirección o no está disponible en este momento."
                  )}
                </p>
              </div>

              {/* Botones interactivos */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link to="/projects">
                  <ButtonComponents link="/projects">
                    Volver a proyectos
                  </ButtonComponents>
                </Link>
                {onRetry && (
                  <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 theme-border hover:border-[#FF6F61] hover:text-[#FF6F61] font-secondary font-semibold text-sm sm:text-base transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
                  >
                    <IoRefresh className="text-lg" aria-hidden="true" />
                    <span>Reintentar</span>
                  </button>
                )}

                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-secondary text-sm font-semibold opacity-75 hover:opacity-100 hover:text-[#FF6F61] transition-colors duration-200"
                >
                  <IoHomeOutline className="text-base" aria-hidden="true" />
                  <span>Inicio</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
