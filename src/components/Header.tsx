import React, { useState, useRef, useEffect } from 'react';
import {
  SlidersHorizontal,
  Volume2,
  Square,
  Menu,
  X,
  Check,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { TextScale } from '../types';
import { INSTITUTIONAL_DATA } from '../data/associationData';

export const Header: React.FC = () => {
  const {
    activeRoute,
    navigateTo,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    easyReading,
    toggleEasyReading,
    isSpeaking,
    speakCurrentPage,
    stopSpeech,
    announcement,
  } = useAccessibility();

  const [readingMenuOpen, setReadingMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Orden exacto de la Auditoría portada 22/11/2026:
  // Inicio, Qué hacemos, Biblioteca (#biblioteca), Proyecto piloto, Participa, Conócenos y Contacto.
  const navItems: { label: string; href: string; matchRoute?: string }[] = [
    { label: 'Inicio', href: '/', matchRoute: '/' },
    { label: 'Qué hacemos', href: '/#que-hacemos', matchRoute: '/que-hacemos' },
    { label: 'Biblioteca', href: '/#biblioteca', matchRoute: '/biblioteca' },
    { label: 'Proyecto piloto', href: '/proyecto', matchRoute: '/proyecto' },
    { label: 'Participa', href: '/#participa', matchRoute: '/participa' },
    { label: 'Conócenos', href: '/conocenos', matchRoute: '/conocenos' },
    { label: 'Contacto', href: '/contacto', matchRoute: '/contacto' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setReadingMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setReadingMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    // Si estamos ya en la portada y el enlace tiene un ancla (#...), desplazamiento suave sin recargar
    if (activeRoute === '/' && href.startsWith('/#')) {
      const targetId = href.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        try {
          window.history.pushState({}, '', href);
        } catch {}
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigateTo(href);
  };

  return (
    <header
      className="sticky top-0 z-40 w-full bg-[#F7F3EB] border-b border-[#1D3532]/15 transition-colors"
      role="banner"
    >
      {/* Región viva para lectores de pantalla */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Enlace de salto al contenido principal (WCAG 2.4.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#1D3532] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:font-bold focus:shadow-md"
      >
        Saltar al contenido principal
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[72px] py-2 flex items-center justify-between gap-2">
        {/* Izquierda: Logotipo Oficial de NutriDiversa (horizontal en escritorio, cuadrado/compacto en espacios reducidos o móvil) */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-center min-h-[44px] py-1 focus:outline-none rounded-lg shrink-0"
          aria-label="Logotipo de la Asociación NutriDiversa"
        >
          {/* Versión horizontal oficial para escritorio/tablet */}
          <span className="hidden sm:flex flex-col justify-center">
            <img
              src={INSTITUTIONAL_DATA.logoUrl}
              alt="Logotipo de la Asociación NutriDiversa"
              className="h-10 lg:h-11 w-auto object-contain select-none"
            />
            <span className="hidden xl:block text-[11px] font-bold tracking-wide text-[#1D3532] leading-tight mt-0.5 pl-1">
              — Asociación de Nutrición en la Discapacidad —
            </span>
          </span>

          {/* Versión cuadrada/compacta oficial para espacios reducidos o móvil */}
          <img
            src={INSTITUTIONAL_DATA.squareLogoUrl}
            alt="Logotipo de la Asociación NutriDiversa"
            className="sm:hidden h-12 w-auto object-contain select-none"
          />
        </a>

        {/* Centro: Menú de navegación en el orden exacto */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const isActive =
              activeRoute === item.matchRoute &&
              item.href !== '/#que-hacemos' &&
              item.href !== '/#biblioteca' &&
              item.href !== '/#participa';
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center justify-center min-h-[44px] px-3 py-2 rounded-xl text-[0.96rem] font-bold transition-colors ${
                  isActive
                    ? 'bg-[#EAF5EF] text-[#1D3532] underline decoration-2 underline-offset-4'
                    : 'text-[#1D3532] hover:bg-[#EAF5EF]/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Derecha: Opciones de lectura + Menú móvil */}
        <div className="flex items-center gap-2 shrink-0" ref={dropdownRef}>
          <div className="relative">
            <button
              type="button"
              onClick={() => setReadingMenuOpen((prev) => !prev)}
              aria-expanded={readingMenuOpen}
              aria-haspopup="dialog"
              aria-controls="reading-options-panel"
              className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl border text-sm font-bold transition-colors ${
                readingMenuOpen || easyReading || highContrast || fontScale !== '100' || isSpeaking
                  ? 'bg-[#EAF5EF] border-[#1D3532] text-[#1D3532]'
                  : 'bg-white border-[#1D3532]/25 text-[#1D3532] hover:bg-[#EAF5EF]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D96820] shrink-0" aria-hidden="true" />
              <span className="hidden md:inline">Opciones de lectura</span>
              <span className="md:hidden">Lectura</span>
            </button>

            {/* Panel flotante limpio de Opciones de lectura */}
            {readingMenuOpen && (
              <div
                id="reading-options-panel"
                role="dialog"
                aria-label="Opciones de lectura y accesibilidad"
                className="absolute right-0 mt-2 w-[300px] sm:w-[350px] max-w-[calc(100vw-1.5rem)] bg-white border border-[#1D3532]/25 rounded-2xl shadow-xl p-5 z-50 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#1D3532]/15 pb-3">
                  <h2 className="text-lg font-bold text-[#1D3532]">
                    Opciones de lectura
                  </h2>
                  <button
                    type="button"
                    onClick={() => setReadingMenuOpen(false)}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-[#20282E] hover:bg-[#F7F3EB]"
                    aria-label="Cerrar opciones de lectura"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* 1. Tamaño de texto */}
                <div>
                  <span className="block text-sm font-bold text-[#20282E] mb-2">
                    1. Tamaño de texto
                  </span>
                  <div
                    className="grid grid-cols-3 gap-2"
                    role="group"
                    aria-label="Seleccionar tamaño de texto"
                  >
                    {(
                      [
                        { scale: '100', label: 'Normal', pct: '100%' },
                        { scale: '115', label: 'Grande', pct: '115%' },
                        { scale: '130', label: 'Muy grande', pct: '130%' },
                      ] as { scale: TextScale; label: string; pct: string }[]
                    ).map((opt) => {
                      const selected = fontScale === opt.scale;
                      return (
                        <button
                          key={opt.scale}
                          type="button"
                          onClick={() => setFontScale(opt.scale)}
                          aria-pressed={selected}
                          className={`min-h-[44px] px-2 py-2 rounded-lg border text-xs sm:text-sm font-bold flex flex-col items-center justify-center transition-colors ${
                            selected
                              ? 'bg-[#1D3532] text-white border-[#1D3532]'
                              : 'bg-white text-[#20282E] border-[#1D3532]/25 hover:bg-[#F7F3EB]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className="text-[11px] opacity-85">({opt.pct})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Contraste */}
                <div>
                  <span className="block text-sm font-bold text-[#20282E] mb-2">
                    2. Contraste visual
                  </span>
                  <div
                    className="grid grid-cols-1 gap-2"
                    role="group"
                    aria-label="Seleccionar modo de contraste"
                  >
                    <button
                      type="button"
                      onClick={() => setHighContrast(false)}
                      aria-pressed={!highContrast}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-sm text-left flex items-center justify-between transition-colors ${
                        !highContrast
                          ? 'bg-[#EAF5EF] border-[#1D3532] text-[#1D3532] font-bold'
                          : 'bg-white border-[#1D3532]/25 text-[#20282E] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <span>Diseño cálido predeterminado</span>
                      {!highContrast && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setHighContrast(true)}
                      aria-pressed={highContrast}
                      className={`min-h-[44px] px-3 py-2 rounded-lg border text-sm text-left flex items-center justify-between transition-colors ${
                        highContrast
                          ? 'bg-black border-[#FFD700] text-[#FFD700] font-bold'
                          : 'bg-white border-[#1D3532]/25 text-[#20282E] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <span>Modo alto contraste</span>
                      {highContrast && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  </div>
                </div>

                {/* 3. Resumen sencillo */}
                <div className="pt-1 border-t border-[#1D3532]/15">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-sm font-bold text-[#20282E]">
                        3. Resumen sencillo
                      </span>
                      <span className="block text-xs text-[#20282E]/80">
                        Muestra una explicación cotidiana al inicio de cada página.
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={easyReading}
                      onClick={toggleEasyReading}
                      className={`min-w-[64px] min-h-[44px] px-3 rounded-lg border text-sm font-bold transition-colors shrink-0 ${
                        easyReading
                          ? 'bg-[#1D3532] text-white border-[#1D3532]'
                          : 'bg-[#F7F3EB] text-[#20282E] border-[#1D3532]/25'
                      }`}
                    >
                      {easyReading ? 'Activo' : 'Activar'}
                    </button>
                  </div>
                </div>

                {/* 4. Lectura en voz alta */}
                <div className="pt-1 border-t border-[#1D3532]/15">
                  <span className="block text-sm font-bold text-[#20282E] mb-2">
                    4. Lectura en voz alta
                  </span>
                  <button
                    type="button"
                    onClick={isSpeaking ? stopSpeech : speakCurrentPage}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                      isSpeaking
                        ? 'bg-[#A94F1D] text-white border-[#A94F1D]'
                        : 'bg-[#1D3532] text-white border-[#1D3532] hover:bg-[#A94F1D]'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Detener lectura en voz alta</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span>Escuchar el contenido de esta página</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Botón de menú móvil / tablet (44x44px mínimo garantizado) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="xl:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[#1D3532]/25 bg-white text-[#1D3532] hover:bg-[#EAF5EF]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil limpio sin scroll horizontal */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegación móvil"
          className="xl:hidden bg-white border-b border-[#1D3532]/20 px-4 py-4 space-y-1.5 shadow-lg"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.matchRoute;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-base font-bold ${
                  isActive
                    ? 'bg-[#EAF5EF] text-[#1D3532]'
                    : 'text-[#1D3532] hover:bg-[#F7F3EB]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
