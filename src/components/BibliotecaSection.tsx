import React, { useState } from 'react';
import { ExternalLink, ShieldAlert, CheckCircle2, BookOpen } from 'lucide-react';
import { LIBRARY_CATEGORIES, LIBRARY_RESOURCES } from '../data/associationData';

export const BibliotecaSection: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const handleCategoryClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    categoryId: string,
    anchorId: string
  ) => {
    e.preventDefault();
    setActiveCategoryId((prev) => (prev === categoryId ? null : categoryId));
    const targetEl = document.getElementById(anchorId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="biblioteca"
      aria-labelledby="biblioteca-heading"
      className="bg-[#EAF5EF] border-b border-[#D5E0DA] py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabecera de Biblioteca NutriDiversa */}
        <div className="max-w-4xl space-y-4">
          <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
            Biblioteca NutriDiversa
          </p>

          <h2
            id="biblioteca-heading"
            className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-[#1D3532] leading-[1.2]"
          >
            Recursos fiables para familias, personas con discapacidad y profesionales
          </h2>

          <p className="text-base sm:text-[1.1rem] text-[#20282E] leading-[1.6] max-w-[70ch]">
            Selección inicial de guías, informes y portales elaborados por organismos públicos o
            entidades estatales especializadas. Cada ficha identifica quién publica el recurso y
            para qué puede resultar útil.
          </p>

          {/* Aviso de uso obligatorio */}
          <div className="bg-white rounded-2xl border border-[#1D3532]/25 border-l-4 border-l-[#D96820] p-5 flex items-start gap-3.5 shadow-2xs">
            <ShieldAlert className="w-6 h-6 text-[#D96820] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-base text-[#20282E] leading-relaxed">
              Estos materiales ofrecen información general. No sustituyen una valoración sanitaria,
              nutricional o terapéutica individual. Los enlaces se revisaron el 22 de noviembre de
              2026.
            </p>
          </div>
        </div>

        {/* Índice de botones de categoría (altura mínima 44px, navegables por teclado, desplazamiento suave sin recargar, sin ocultar todo el contenido si falla JS) */}
        <nav
          aria-label="Índice de categorías de la Biblioteca NutriDiversa"
          className="space-y-3"
        >
          <p className="text-sm font-bold text-[#1D3532]">
            Explorar por ámbito específico (diferenciando discapacidad intelectual y del desarrollo
            de otros ámbitos):
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {LIBRARY_CATEGORIES.map((cat, index) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.anchorId}`}
                  onClick={(e) => handleCategoryClick(e, cat.id, cat.anchorId)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm sm:text-base font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#1D3532] text-white border-[#1D3532] shadow-xs'
                      : 'bg-white text-[#1D3532] border-[#1D3532]/30 hover:bg-[#F7F3EB] hover:border-[#1D3532]'
                  }`}
                >
                  <span className="text-xs px-2 py-0.5 rounded-md bg-[#EAF5EF] text-[#1D3532] font-bold">
                    {index + 1}
                  </span>
                  <span>{cat.name}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Cuadrícula de las 10 fichas iniciales (2 columnas en escritorio, 1 en móvil; sin ocultar el contenido si falla JS) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIBRARY_RESOURCES.map((item, idx) => {
            // Asignar el id de ancla a la primera ficha de cada categoría para el desplazamiento suave
            const isFirstOfCategory =
              LIBRARY_RESOURCES.findIndex((r) => r.categoryId === item.categoryId) === idx;
            const categoryObj = LIBRARY_CATEGORIES.find((c) => c.id === item.categoryId);
            const anchorId = isFirstOfCategory && categoryObj ? categoryObj.anchorId : undefined;
            const isHighlighted = activeCategoryId === item.categoryId;

            return (
              <article
                key={item.id}
                id={anchorId}
                className={`bg-white rounded-2xl border p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5 scroll-mt-24 transition-colors ${
                  isHighlighted
                    ? 'border-2 border-[#A94F1D] ring-2 ring-[#A94F1D]/15'
                    : 'border-[#1D3532]/20'
                }`}
              >
                <div className="space-y-3">
                  {/* Categoría */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#F7F3EB] text-[#1D3532] border border-[#1D3532]/15">
                      <BookOpen className="w-3.5 h-3.5 text-[#D96820]" aria-hidden="true" />
                      <span>{item.categoryName}</span>
                    </span>
                    <span className="text-xs font-bold text-[#1D3532]/70">
                      Ficha {item.id} de 10
                    </span>
                  </div>

                  {/* Entidad autora visible antes del título */}
                  <p className="text-sm font-bold text-[#A94F1D] leading-snug">
                    {item.entity}
                  </p>

                  {/* Título */}
                  <h3 className="text-xl font-bold text-[#1D3532] leading-snug">
                    {item.title}
                  </h3>

                  {/* Resumen breve de máximo 2 frases */}
                  <p className="text-base text-[#20282E] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EAF5EF] space-y-4">
                  {/* Metadatos */}
                  <p className="text-xs sm:text-sm font-medium text-[#20282E]/85 bg-[#F7F3EB] px-3.5 py-2 rounded-lg">
                    {item.metadata}
                  </p>

                  {/* Enlace externo con target="_blank" y rel="noopener noreferrer" */}
                  <div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm sm:text-base transition-colors"
                    >
                      <span>Consultar recurso oficial</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Cierre de la sección: compromiso de revisión semestral y retirada de enlaces obsoletos */}
        <div className="bg-white rounded-2xl border border-[#1D3532]/20 p-6 flex items-start gap-3.5 shadow-2xs">
          <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base text-[#20282E] leading-relaxed">
            <strong className="font-bold text-[#1D3532]">
              Compromiso de actualización y calidad documental:{' '}
            </strong>
            NutriDiversa mantiene un compromiso de revisión semestral de todos los recursos
            enlazados en esta Biblioteca y procede a la retirada o actualización inmediata de
            cualquier enlace obsoleto o documento superado por nueva evidencia oficial. Si detectas
            algún enlace inactivo, puedes escribirnos a{' '}
            <a
              href="mailto:info@nutridiversa.org"
              className="underline font-bold text-[#1D3532]"
            >
              info@nutridiversa.org
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};
