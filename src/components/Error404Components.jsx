import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { CodeIcon } from "@/components/icons/Icons";
import ButtonComponents from "@/components/buttons/ButtonComponents";
import "@/css/ModeLight/mainhome/MainModeLight.css";

const QUICK_LINKS = [
  { label: "Proyectos", to: "/projects" },
  { label: "Sobre mí", to: "/about" },
  { label: "Experiencia", to: "/experience" },
  { label: "Contacto", to: "/contact" },
];

function Error404Components() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const showPath = pathname && pathname !== "/404";

  return (
    <section
      role="alert"
      className="max-w-[1300px] m-auto px-4 py-12 md:py-20 lg:py-24 theme-text"
    >
      <div className="mx-auto max-w-3xl">
        {/* Ventana rectangular dinámica consistente con ProjectNotFoundCard */}
        <div className="group border-3 main-mode-card theme-surface rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
          {/* Barra superior tipo ventana */}
          <div className="flex items-center justify-between px-5 py-3 border-b theme-border/40 bg-current/[0.03]">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6F61]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFEA00]" />
              <span className="h-2.5 w-2.5 rounded-full bg-current/25" />
            </div>

            <span className="font-secondary text-xs font-semibold uppercase tracking-widest opacity-70">
              Error 404 · Página no encontrada
            </span>
          </div>

          {/* Cuerpo rectangular en 2 columnas */}
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Bloque visual izquierdo */}
            <div className="md:col-span-4 flex flex-col items-center justify-center gap-3 p-7 md:p-8 border-b md:border-b-0 md:border-r theme-border/30 bg-current/[0.02]">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FF6F61]/40 bg-[#FF6F61]/10 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                <CodeIcon
                  className="text-3xl text-[#FF6F61]"
                  aria-hidden="true"
                />
              </div>
              <h1 className="font-primary text-5xl font-extrabold tracking-tight text-[#FF6F61]">
                404
              </h1>
              <span className="rounded-full border border-[#FF6F61]/40 bg-[#FF6F61]/10 px-3 py-0.5 font-secondary text-xs font-semibold text-[#FF6F61]">
                Fuera de ruta
              </span>
            </div>

            {/* Contenido y acciones a la derecha */}
            <div className="md:col-span-8 p-7 md:p-9 flex flex-col justify-between gap-6 text-center md:text-left">
              <div className="space-y-2.5">
                <h2 className="font-primary text-2xl sm:text-3xl font-extrabold main-mode-title">
                  Página no encontrada
                </h2>
                <p className="font-secondary text-sm sm:text-base main-mode-paragraph leading-relaxed">
                  {showPath ? (
                    <>
                      La ruta{" "}
                      <code className="rounded bg-current/10 px-1.5 py-0.5 font-semibold theme-text text-xs sm:text-sm">
                        {pathname}
                      </code>{" "}
                      no existe o fue movida. Puedes volver al inicio o explorar
                      otra sección del portafolio.
                    </>
                  ) : (
                    "La página que buscas no existe, cambió de dirección o fue eliminada. Puedes volver al inicio o explorar otra sección."
                  )}
                </p>
              </div>

              {/* Acciones principales */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link to="/">
                  <ButtonComponents>Volver al inicio</ButtonComponents>
                </Link>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 theme-border hover:border-[#FF6F61] hover:text-[#FF6F61] font-secondary font-semibold text-sm lg:text-base transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
                >
                  <IoArrowBack className="text-lg" aria-hidden="true" />
                  <span>Página anterior</span>
                </button>
              </div>

              {/* Accesos rápidos a secciones reales */}
              <div className="pt-4 border-t theme-border/30 flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className="font-secondary text-xs uppercase tracking-wider opacity-60 mr-1">
                  Explorar:
                </span>
                {QUICK_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-full border theme-border/40 px-3 py-1 font-secondary text-xs font-semibold opacity-80 hover:opacity-100 hover:border-[#FF6F61] hover:text-[#FF6F61] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Error404Components;
