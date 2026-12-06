import React, { useState } from 'react';
import {
  Info,
  CheckCircle2,
  ShieldAlert,
  Volume2,
  Smile,
  HandHelping,
  PauseCircle,
  Frown,
  FileText,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { PILOT_STEPS_HOME } from '../../data/associationData';

export const ProyectoView: React.FC = () => {
  const { easyReading, navigateTo, speakText } = useAccessibility();

  const [emailAdulto, setEmailAdulto] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false); // SIEMPRE DESMARCADA POR DEFECTO
  const [submitted, setSubmitted] = useState(false);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const visualBoardItems = [
    {
      id: 'me-gusta',
      label: 'Me gusta',
      phrase: 'Este alimento me gusta y me siento cómodo comiéndolo.',
      icon: <Smile className="w-7 h-7 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'no-me-gusta',
      label: 'No me gusta',
      phrase: 'Prefiero no comer este alimento ahora.',
      icon: <Frown className="w-7 h-7 text-[#D96820]" aria-hidden="true" />,
    },
    {
      id: 'necesito-ayuda',
      label: 'Necesito ayuda',
      phrase: 'Necesito ayuda con el plato, los cubiertos o la comida.',
      icon: <HandHelping className="w-7 h-7 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'necesito-pausa',
      label: 'Necesito una pausa',
      phrase: 'Necesito descansar un momento durante la comida.',
      icon: <PauseCircle className="w-7 h-7 text-[#1D3532]" aria-hidden="true" />,
    },
  ];

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white">
      {/* Resumen sencillo opcional */}
      {easyReading && (
        <section
          aria-label="Resumen sencillo del proyecto piloto"
          className="bg-[#EAF5EF] border-b border-[#1D3532]/20 py-5 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-5xl mx-auto flex items-start gap-3">
            <Info className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-[#20282E]">
              <p className="font-bold text-base text-[#1D3532]">
                Resumen sencillo de esta página:
              </p>
              <p className="text-base leading-relaxed max-w-[65ch]">
                Estamos preparando en Alicante una actividad de educación alimentaria en grupo para familias
                y personas cuidadoras de niños, niñas y adolescentes autistas de 6 a 17 años. Puedes
                apuntarte para recibir aviso cuando se abra la participación.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Encabezado de la página con fase En preparación */}
      <section className="bg-[#F7F3EB] border-b border-[#1D3532]/15 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532] border border-[#1D3532]/20">
              En preparación
            </span>
            <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D] pt-2">
              Primer proyecto piloto en Alicante
            </p>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#1D3532] leading-[1.15]">
            Alimentación y autismo en Alicante
          </h1>

          <div className="bg-white rounded-2xl border border-[#1D3532]/20 p-6 sm:p-8 space-y-3 shadow-2xs">
            <p className="text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
              Estamos preparando una actividad de educación alimentaria en grupo para familias y personas
              cuidadoras de niños, niñas y adolescentes autistas de 6 a 17 años.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="#aviso-apertura"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-[#A94F1D] text-white font-bold text-base hover:bg-[#1D3532] transition-colors"
            >
              Avísame cuando se abra la participación
            </a>
            <a
              href="/contacto?perfil=entidad"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contacto?perfil=entidad');
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border-2 border-[#1D3532] bg-white text-[#1D3532] font-bold text-base hover:bg-[#EAF5EF] transition-colors"
            >
              Quiero colaborar como entidad
            </a>
            <a
              href="/documentos/Dossier-Institucional-NutriDiversa-2026-v1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 justify-center min-h-[48px] px-5 py-3 rounded-xl border border-[#1D3532]/30 bg-white text-[#1D3532] font-bold text-base hover:bg-[#EAF5EF] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#1D3532]" aria-hidden="true" />
              <span>Consultar Dossier Institucional (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes y 4 fases */}
      <section className="py-12 sm:py-16 border-b border-[#1D3532]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#1D3532]">
                ¿En qué estado se encuentra?
              </h2>
              <p className="text-base text-[#20282E] leading-relaxed">
                En fase de preparación y diseño participativo en la provincia de Alicante. Es una
                primera iniciativa educativa abierta a escuchar a las familias antes de su
                ejecución.
              </p>
            </div>

            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#1D3532]">
                ¿Quién puede participar?
              </h2>
              <p className="text-base text-[#20282E] leading-relaxed">
                Familias y personas cuidadoras de niños, niñas y adolescentes autistas de{' '}
                <strong>6 a 17 años</strong> en la provincia de Alicante.
              </p>
            </div>

            <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#1D3532]">
                ¿Tiene algún coste?
              </h2>
              <p className="text-base text-[#20282E] leading-relaxed">
                La participación para las familias es{' '}
                <strong className="text-[#1D3532] font-bold">100 % gratuita</strong>. Todos los
                recursos elaborados serán de acceso abierto.
              </p>
            </div>
          </div>

          {/* Desarrollo claro en 4 pasos */}
          <div className="bg-[#F7F3EB] rounded-2xl border border-[#1D3532]/15 p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D3532]">
              Cómo funcionará el proyecto piloto (4 fases)
            </h2>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PILOT_STEPS_HOME.map((step) => (
                <li
                  key={step.number}
                  className="bg-white rounded-xl border border-[#1D3532]/15 p-5 space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#1D3532] text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-[#1D3532]">
                      {step.number}. {step.title}
                    </h3>
                  </div>
                  <p className="text-base text-[#20282E] leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Muestra interactiva del apoyo visual cotidiano ("Durante la comida") */}
          <div className="bg-[#EAF5EF] rounded-2xl border border-[#1D3532]/20 p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
                Ejemplo de recurso práctico en preparación
              </p>
              <h2 className="text-2xl font-bold text-[#1D3532]">
                Apoyo visual cotidiano: «Durante la comida»
              </h2>
              <p className="text-base text-[#20282E] max-w-[65ch]">
                Ejemplo de tablero de comunicación sencilla pensado para acompañar las comidas.
                Puedes pulsar cualquier tarjeta para escuchar su locución en voz alta:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visualBoardItems.map((item) => {
                const isSelected = selectedCard === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedCard(item.id);
                      speakText(`${item.label}. ${item.phrase}`, item.label);
                    }}
                    className={`min-h-[110px] p-5 rounded-2xl border text-left flex flex-col justify-between transition-colors ${
                      isSelected
                        ? 'bg-[#F7F3EB] border-2 border-[#A94F1D] shadow-xs'
                        : 'bg-white border-[#1D3532]/20 hover:border-[#1D3532]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      {item.icon}
                      <Volume2 className="w-4 h-4 text-[#1D3532]" aria-hidden="true" />
                    </div>
                    <div className="pt-3">
                      <p className="text-lg font-bold text-[#1D3532]">{item.label}</p>
                      <p className="text-xs text-[#20282E] mt-1">{item.phrase}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nota de alcance sanitario */}
          <div className="bg-white rounded-2xl border border-[#1D3532]/20 border-l-4 border-l-[#D96820] p-6 sm:p-7 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-[#D96820] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#1D3532]">
                Alcance exclusivamente educativo y no clínico
              </h2>
              <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
                Proyecto exclusivamente educativo y comunitario en fase de preparación. No ofrece
                diagnósticos médicos, dietas personalizadas ni tratamientos clínicos, y no recoge
                datos de salud en esta fase informativa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Aviso de Apertura (Único campo obligatorio: Correo electrónico de la persona adulta) */}
      <section
        id="aviso-apertura"
        aria-labelledby="form-aviso-heading"
        className="py-14 sm:py-20 bg-[#F7F3EB]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-2xl border border-[#1D3532]/25 p-6 sm:p-10 shadow-xs space-y-6">
            <div className="space-y-2">
              <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
                Aviso de apertura
              </p>
              <h2
                id="form-aviso-heading"
                className="text-2xl sm:text-3xl font-bold text-[#1D3532]"
              >
                Avísame cuando se abra la participación
              </h2>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#EAF5EF] border border-[#1D3532] rounded-xl p-6 text-[#1D3532] space-y-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0" aria-hidden="true" />
                  <p className="font-bold text-lg">
                    Hemos registrado tu solicitud de aviso sobre la apertura de la participación en el
                    proyecto piloto de Alicante.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNoticeSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="proy_email_adulto"
                    className="block text-sm font-bold text-[#20282E] mb-1.5"
                  >
                    Correo electrónico de la persona adulta <span className="text-[#A94F1D]">*</span>
                  </label>
                  <input
                    id="proy_email_adulto"
                    name="email_adulto"
                    type="email"
                    required
                    value={emailAdulto}
                    onChange={(e) => setEmailAdulto(e.target.value)}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#F7F3EB]/50 text-[#20282E]"
                  />
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <input
                    id="proy_privacidad_adulto"
                    name="privacidad_adulto"
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-[#1D3532]/30 text-[#1D3532] shrink-0"
                  />
                  <label
                    htmlFor="proy_privacidad_adulto"
                    className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                  >
                    Usaremos tu correo para avisarte cuando se abra la participación en el proyecto
                    piloto de Alicante. Puedes consultar cómo tratamos tus datos en la{' '}
                    <a
                      href="/privacidad"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/privacidad');
                      }}
                      className="underline font-bold text-[#1D3532]"
                    >
                      Política de privacidad
                    </a>
                    . <span className="text-[#A94F1D] font-bold">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
                >
                  Avísame cuando se abra la participación
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-[#1D3532]/15 text-xs sm:text-sm text-[#20282E] space-y-2 leading-relaxed">
              <p>
                Para otras consultas, escríbenos a{' '}
                <a href="mailto:info@nutridiversa.org" className="underline font-bold text-[#1D3532]">
                  info@nutridiversa.org
                </a>
                . Procuramos responder en un plazo de 10 días naturales. Evita incluir informes,
                datos de salud o datos identificativos de menores.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
