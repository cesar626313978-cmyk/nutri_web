import React from 'react';
import {
  BookOpen,
  MessageSquareHeart,
  GraduationCap,
  Handshake,
  Users,
  Building2,
  Info,
  ShieldCheck,
  MapPin,
  Globe,
  HeartHandshake,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  INSTITUTIONAL_DATA,
  TRUST_BAND_ITEMS,
  WHAT_WE_DO_LINES,
  PILOT_STEPS_HOME,
  BOARD_MEMBERS,
} from '../../data/associationData';
import { BibliotecaSection } from '../BibliotecaSection';

interface HomeViewProps {
  showPilotInHero?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({ showPilotInHero = true }) => {
  const { navigateTo, easyReading } = useAccessibility();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    fallbackPath: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateTo(fallbackPath);
    }
  };

  const lineIcons = [
    <BookOpen key="info" className="w-6 h-6 text-[#D96820]" aria-hidden="true" />,
    <MessageSquareHeart key="escucha" className="w-6 h-6 text-[#D96820]" aria-hidden="true" />,
    <GraduationCap key="edu" className="w-6 h-6 text-[#D96820]" aria-hidden="true" />,
    <Handshake key="entidades" className="w-6 h-6 text-[#D96820]" aria-hidden="true" />,
  ];

  const trustIcons = [
    <ShieldCheck key="nat" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <Globe key="alc" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <MapPin key="sede" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
    <HeartHandshake key="enf" className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />,
  ];

  // Tarjeta secundaria visible al entrar, con MENOR tamaño y peso visual/contraste que el titular general
  const renderSecondaryPilotCard = () => (
    <aside
      aria-label="Tarjeta secundaria del primer proyecto piloto"
      className="bg-white/95 rounded-2xl border border-[#1D3532]/20 border-t-4 border-t-[#D96820] shadow-xs p-5 space-y-2.5"
    >
      <div className="space-y-0.5">
        <p className="uppercase tracking-[0.06em] text-xs font-bold text-[#A94F1D]">
          Primer proyecto piloto
        </p>
        <p className="text-sm font-bold text-[#1D3532]">
          ¿Quieres conocerlo?
        </p>
      </div>

      {/* Título con menor tamaño que el H1 dominante */}
      <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
        Alimentación y autismo en familias de menores y jóvenes de 6 a 17 años
      </h2>

      <p className="text-sm text-[#20282E] leading-relaxed">
        Se está preparando en Alicante un proyecto informativo para conocer las experiencias de las
        familias ante las dificultades alimentarias y nutricionales, la selectividad con texturas,
        los problemas gastrointestinales frecuentes y las rutinas durante las comidas.
      </p>

      <div className="pt-1.5 flex flex-col sm:flex-row flex-wrap gap-2">
        <a
          href="#proyecto-piloto"
          onClick={(e) => scrollToSection(e, 'proyecto-piloto', '/proyecto')}
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-sm transition-colors"
        >
          Quiero conocer el projecto
        </a>
        <a
          href="/contacto?perfil=entidad"
          onClick={(e) => handleNav(e, '/contacto?perfil=entidad')}
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl border border-[#1D3532] bg-white text-[#1D3532] font-bold text-sm hover:bg-[#F7F3EB] transition-colors"
        >
          Quiero colaborar como entidad
        </a>
      </div>
    </aside>
  );

  return (
    <div className="w-full bg-[#F7F3EB]">
      {/* Resumen sencillo opcional */}
      {easyReading && (
        <section
          aria-label="Resumen sencillo de la portada"
          className="bg-[#EAF5EF] border-b border-[#1D3532]/20 py-5 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto flex items-start gap-3">
            <Info className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-[#20282E]">
              <p className="font-bold text-base text-[#1D3532]">
                Resumen sencillo de esta página:
              </p>
              <p className="text-base leading-relaxed max-w-[65ch]">
                NutriDiversa es una asociación estatal sin ánimo de lucro de reciente creación con
                sede en Alicante. Su propósito es ofrecer información alimentaria accesible, una
                biblioteca de recursos fiables y proyectos informativos para personas con
                discapacidad, sus familias y quienes las acompañan. Su primer proyecto piloto en
                Alicante se dirige a familias de menores y jóvenes autistas de 6 a 17 años.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2) PRIMERA PANTALLA (Fondo crema #F7F3EB, 50% titular general dominante + botones grandes / 50% imagen ecosistema integrada directamente en la página sin contenedor div) */}
      <section
        aria-labelledby="hero-heading"
        className="bg-[#F7F3EB] border-b border-[#1D3532]/15 py-10 sm:py-14 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Mitad Izquierda (6 de 12 columnas): Identidad general de NutriDiversa + Botones más grandes */}
            <div className="lg:col-span-6 space-y-6">
              <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
                Asociación de nutrición inclusiva y discapacidad
              </p>

              {/* Titular dominante (el más grande de toda la portada) */}
              <h1
                id="hero-heading"
                className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-[#1D3532] leading-[1.12]"
              >
                Alimentación y nutrición accesibles para personas con discapacidad y sus familias
              </h1>

              {/* Texto breve transparente */}
              <p className="text-base sm:text-[1.2rem] text-[#20282E] leading-[1.6] max-w-[62ch]">
                Impulsamos información, recursos y proyectos informativos que tienen en cuenta
                distintas necesidades de apoyo, partiendo de la escucha a las personas, a sus
                familias y a quienes las acompañan.
              </p>

              {/* Botones más grandes y visibles después del texto */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                <a
                  href="#que-hacemos"
                  onClick={(e) => scrollToSection(e, 'que-hacemos', '/que-hacemos')}
                  className="inline-flex items-center justify-center min-h-[56px] px-8 py-4 rounded-2xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-lg sm:text-xl transition-colors shadow-sm"
                >
                  Conocer NutriDiversa
                </a>

                <a
                  href="#participa"
                  onClick={(e) => scrollToSection(e, 'participa', '/contacto')}
                  className="inline-flex items-center justify-center min-h-[56px] px-8 py-4 rounded-2xl border-2 border-[#1D3532] bg-white/90 text-[#1D3532] font-bold text-lg sm:text-xl hover:bg-[#EAF5EF] transition-colors"
                >
                  Cómo colaborar
                </a>
              </div>

              {showPilotInHero && <div className="pt-4">{renderSecondaryPilotCard()}</div>}
            </div>

            {/* Mitad Derecha (6 de 12 columnas): Imagen oficial integrada directamente en la página sin ningún recuadro, borde ni fondo de contenedor */}
            <img
              src={INSTITUTIONAL_DATA.heroDiagramUrl}
              alt="Esquema de la comunidad NutriDiversa: Personas con discapacidad, Familias, Personas cuidadoras y Entidades y profesionales en torno a la Asociación de Nutrición en la Discapacidad"
              className="lg:col-span-6 w-full max-w-[560px] lg:max-w-none mx-auto h-auto object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 3) CONFIANZA: datos verificados breves (sin dirección de vivienda particular) */}
      <section
        aria-label="Datos verificados de la asociación"
        className="bg-white border-b border-[#1D3532]/15 py-6"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {TRUST_BAND_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className="bg-[#F7F3EB] rounded-xl border border-[#1D3532]/15 p-4 flex items-start gap-3"
              >
                <div className="mt-0.5">{trustIcons[idx]}</div>
                <div className="space-y-0.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                    {item.label}
                  </p>
                  <p className="text-sm font-bold text-[#20282E] leading-snug">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) QUÉ HACEMOS (#que-hacemos) */}
      <section
        id="que-hacemos"
        aria-labelledby="que-hacemos-heading"
        className="bg-[#F7F3EB] border-b border-[#1D3532]/15 py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
              Qué hacemos
            </p>
            <h2
              id="que-hacemos-heading"
              className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-[#1D3532] leading-[1.2]"
            >
              Trabajamos para que la información alimentaria sea comprensible y útil
            </h2>
            <p className="text-base text-[#20282E] leading-relaxed">
              Como asociación de reciente creación, NutriDiversa estructura su actividad en torno a
              cuatro líneas de propósito para acercar información fiable y comprensible:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO_LINES.map((line, index) => (
              <div
                key={line.id}
                className="bg-white rounded-2xl border border-[#1D3532]/20 p-6 space-y-4 flex flex-col justify-between shadow-2xs"
              >
                <div className="space-y-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#EAF5EF] flex items-center justify-center">
                    {lineIcons[index]}
                  </div>
                  <h3 className="text-xl font-bold text-[#1D3532] leading-snug">
                    {line.title}
                  </h3>
                  <p className="text-base text-[#20282E] leading-relaxed">{line.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) BIBLIOTECA NUTRIDIVERSA (#biblioteca) */}
      <BibliotecaSection />

      {/* 6) PRIMER PROYECTO PILOTO: sección ampliada con contexto, destinatarios (menores y jóvenes de 6 a 17 años), ubicación (Alicante), participación y colaboración */}
      <section
        id="proyecto-piloto"
        aria-labelledby="piloto-completo-heading"
        className="bg-[#F7F3EB] border-b border-[#1D3532]/15 py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#1D3532]/20 border-t-4 border-t-[#D96820] p-6 sm:p-10 lg:p-12 shadow-sm space-y-8">
            <div className="max-w-3xl space-y-3">
              <div className="space-y-1">
                <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
                  Primer proyecto piloto
                </p>
                <p className="text-base sm:text-lg font-bold text-[#1D3532]">
                  ¿Quieres conocerlo?
                </p>
              </div>

              <h2
                id="piloto-completo-heading"
                className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#1D3532] leading-[1.2]"
              >
                Alimentación y autismo en familias de menores y jóvenes de 6 a 17 años
              </h2>

              <p className="text-base sm:text-[1.1rem] text-[#20282E] leading-[1.6] max-w-[65ch]">
                Se está preparando en Alicante un proyecto informativo para conocer las experiencias
                de las familias ante las dificultades alimentarias y nutricionales, la selectividad
                con texturas, los problemas gastrointestinales frecuentes y las rutinas durante las
                comidas.
              </p>
            </div>

            {/* Datos clave de contexto, destinatarios, ubicación y participación */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-5 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  Destinatarios
                </p>
                <p className="text-base font-bold text-[#1D3532]">
                  Familias de menores y jóvenes de 6 a 17 años
                </p>
                <p className="text-sm text-[#20282E] leading-relaxed">
                  Dirigido a madres, padres, tutores legales y personas cuidadoras de menores y
                  jóvenes autistas de 6 a 17 años.
                </p>
              </div>

              <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-5 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  Ubicación y modalidad
                </p>
                <p className="text-base font-bold text-[#1D3532]">
                  Provincia de Alicante · 100 % gratuito
                </p>
                <p className="text-sm text-[#20282E] leading-relaxed">
                  Iniciativa piloto en fase de preparación en Alicante con participación gratuita
                  para las familias e implicación de entidades colaboradoras.
                </p>
              </div>

              <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-5 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  Alcance educativo
                </p>
                <p className="text-base font-bold text-[#1D3532]">
                  Información alimentaria
                </p>
                <p className="text-sm text-[#20282E] leading-relaxed">
                  No ofrece diagnósticos médicos, dietas personalizadas ni tratamientos clínicos, y
                  no sustituye la atención sanitaria.
                </p>
              </div>
            </div>

            {/* Desarrollo en 4 pasos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PILOT_STEPS_HOME.map((step) => (
                <div
                  key={step.number}
                  className="bg-[#EAF5EF]/60 rounded-2xl border border-[#1D3532]/15 p-5 space-y-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-8 h-8 rounded-full bg-[#1D3532] text-white font-bold text-sm flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-[#1D3532]">
                      {step.number}. {step.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#20282E] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Botones obligatorios: "Quiero conocer el proyecto" y "Quiero colaborar como entidad" */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="/proyecto"
                onClick={(e) => handleNav(e, '/proyecto')}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
              >
                Quiero conocer el proyecto
              </a>

              <a
                href="/contacto?perfil=entidad"
                onClick={(e) => handleNav(e, '/contacto?perfil=entidad')}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border-2 border-[#1D3532] bg-white text-[#1D3532] font-bold text-base hover:bg-[#EAF5EF] transition-colors"
              >
                Quiero colaborar como entidad
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7) PARTICIPA Y CONTACTO (#participa) + RESUMEN INSTITUCIONAL Y JUNTA DIRECTIVA */}
      <section
        id="participa"
        aria-labelledby="participa-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
              Participa y contacto
            </p>
            <h2
              id="participa-heading"
              className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#1D3532] leading-[1.2]"
            >
              Vías directas para familias, entidades y personas asociadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Ruta 1 — Soy familiar */}
            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/20 p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#1D3532]">
                  <Users className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D3532]">Soy familiar</h3>
                <p className="text-base text-[#20282E] leading-relaxed max-w-[60ch]">
                  Quiero recibir aviso e información cuando se abra la participación del proyecto
                  piloto en Alicante para familias de menores y jóvenes de 6 a 17 años.
                </p>
              </div>
              <div>
                <a
                  href="/contacto?perfil=familia"
                  onClick={(e) => handleNav(e, '/contacto?perfil=familia')}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-base transition-colors"
                >
                  Solicitar información para familias
                </a>
              </div>
            </div>

            {/* Ruta 2 — Represento a una entidad o soy profesional */}
            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/20 p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#1D3532]">
                  <Building2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D3532]">
                  Represento a una entidad o soy profesional
                </h3>
                <p className="text-base text-[#20282E] leading-relaxed max-w-[60ch]">
                  Puedo facilitar contacto con familias, ceder un espacio, revisar la accesibilidad
                  o aportar conocimiento técnico.
                </p>
              </div>
              <div>
                <a
                  href="/contacto?perfil=entidad"
                  onClick={(e) => handleNav(e, '/contacto?perfil=entidad')}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl border-2 border-[#1D3532] bg-white text-[#1D3532] font-bold text-base hover:bg-[#EAF5EF] transition-colors"
                >
                  Proponer colaboración institucional
                </a>
              </div>
            </div>

            {/* Ruta 3 — NutriDiversa te escucha */}
            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/20 p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#EAF5EF] flex items-center justify-center text-[#1D3532]">
                  <MessageSquareHeart className="w-6 h-6 text-[#D96820]" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D3532]">NutriDiversa te escucha</h3>
                <p className="text-base text-[#20282E] leading-relaxed max-w-[60ch]">
                  ¿Qué dudas sobre alimentación aparecen en vuestro día a día? Queremos conocer qué temas
                  interesan a las familias para preparar recursos y actividades educativas. Empezamos por la
                  alimentación y el autismo.
                </p>
              </div>
              <div>
                <a
                  href="/nutridiversa-te-escucha"
                  onClick={(e) => handleNav(e, '/nutridiversa-te-escucha')}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
                >
                  Ver la encuesta sobre alimentación y autismo
                </a>
              </div>
            </div>
          </div>

          {/* Bloque institucional de transparencia y Junta Directiva literal en portada */}
          <div className="bg-[#EAF5EF] rounded-2xl border border-[#1D3532]/20 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  Gobernanza y Transparencia Institucional
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1D3532]">
                  Junta Directiva de la Asociación NutriDiversa
                </h3>
                <p className="text-sm sm:text-base text-[#20282E]">
                  NIF G22670707 · Registro Nacional de Asociaciones nº 632919 · Sede en Alicante ·{' '}
                  <a
                    href="mailto:info@nutridiversa.org"
                    className="underline font-bold text-[#1D3532]"
                  >
                    info@nutridiversa.org
                  </a>
                </p>
              </div>
              <div>
                <a
                  href="/conocenos"
                  onClick={(e) => handleNav(e, '/conocenos')}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm transition-colors"
                >
                  Conócenos y Transparencia
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {BOARD_MEMBERS.map((member) => (
                <div
                  key={member.role}
                  className="bg-white rounded-xl border border-[#1D3532]/15 p-4 space-y-1"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                    {member.role}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug">
                    {member.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
