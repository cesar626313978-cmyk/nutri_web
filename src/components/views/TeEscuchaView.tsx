import React, { useState } from 'react';
import { Info, CheckCircle2, MessageSquareHeart, ArrowLeft } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const TeEscuchaView: React.FC = () => {
  const { easyReading, navigateTo } = useAccessibility();

  // Estado del formulario de encuesta anónima
  const [selectedQ1, setSelectedQ1] = useState<string[]>([]);
  const [selectedQ2, setSelectedQ2] = useState<string>('');
  const [selectedQ3, setSelectedQ3] = useState<string>('');
  const [selectedQ4, setSelectedQ4] = useState<string[]>([]);
  const [selectedQ5, setSelectedQ5] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const q1Options = [
    'Poca variedad de alimentos o rechazo a alimentos nuevos, sabores, olores o texturas',
    'Apetito o cantidad que come',
    'Rutinas, cambios o malestar durante las comidas',
    'Dificultades para masticar o tragar',
    'Molestias digestivas',
    'Peso y alimentación durante el crecimiento',
    'Ninguno de estos temas',
  ];

  const q2Options = [
    'Nada',
    'Poco',
    'Bastante',
    'Mucho',
    'Prefiero dejar esta pregunta sin responder',
  ];

  const q3Options = [
    'Entender el rechazo a ciertos alimentos y acompañar la aceptación de alimentos nuevos',
    'Apetito y cantidad de comida',
    'Organizar las rutinas y acompañar el malestar en las comidas',
    'Dificultades para masticar o tragar y a quién acudir',
    'Molestias digestivas y cuándo consultar',
    'Alimentación y peso durante el crecimiento',
    'No tengo preferencia',
  ];

  const q4Options = [
    'La información es difícil de entender o contradictoria',
    'Las propuestas son difíciles de aplicar en casa',
    'Falta de tiempo',
    'Coste de los alimentos o de los apoyos',
    'No sabemos a quién acudir',
    'Ninguna de estas dificultades',
  ];

  const q5Options = [
    'Guía breve para leer o descargar',
    'Vídeo breve con subtítulos',
    'Encuentro en línea',
    'Taller educativo grupal presencial',
    'Por ahora no me interesa',
  ];

  const handleQ1Change = (opt: string) => {
    if (opt === 'Ninguno de estos temas') {
      setSelectedQ1(['Ninguno de estos temas']);
      setSelectedQ2(''); // Oculta y borra Q2 si se marca ninguno
      return;
    }
    // Si ya estaba "Ninguno", quitarlo
    const currentWithoutNinguno = selectedQ1.filter((item) => item !== 'Ninguno de estos temas');
    if (currentWithoutNinguno.includes(opt)) {
      setSelectedQ1(currentWithoutNinguno.filter((item) => item !== opt));
    } else {
      if (currentWithoutNinguno.length >= 3) {
        setErrorMessage('Puedes seleccionar hasta tres temas en la pregunta 1.');
        return;
      }
      setErrorMessage(null);
      setSelectedQ1([...currentWithoutNinguno, opt]);
    }
  };

  const handleQ4Change = (opt: string) => {
    if (opt === 'Ninguna de estas dificultades') {
      setSelectedQ4(['Ninguna de estas dificultades']);
      return;
    }
    const currentWithoutNinguna = selectedQ4.filter((item) => item !== 'Ninguna de estas dificultades');
    if (currentWithoutNinguna.includes(opt)) {
      setSelectedQ4(currentWithoutNinguna.filter((item) => item !== opt));
    } else {
      if (currentWithoutNinguna.length >= 2) {
        setErrorMessage('Puedes seleccionar hasta dos opciones en la pregunta 4.');
        return;
      }
      setErrorMessage(null);
      setSelectedQ4([...currentWithoutNinguna, opt]);
    }
  };

  const handleQ5Change = (opt: string) => {
    if (opt === 'Por ahora no me interesa') {
      setSelectedQ5(['Por ahora no me interesa']);
      return;
    }
    const currentWithoutNoInteresa = selectedQ5.filter((item) => item !== 'Por ahora no me interesa');
    if (currentWithoutNoInteresa.includes(opt)) {
      setSelectedQ5(currentWithoutNoInteresa.filter((item) => item !== opt));
    } else {
      if (currentWithoutNoInteresa.length >= 2) {
        setErrorMessage('Puedes seleccionar hasta dos opciones en la pregunta 5.');
        return;
      }
      setErrorMessage(null);
      setSelectedQ5([...currentWithoutNoInteresa, opt]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isNingunoQ1 = selectedQ1.includes('Ninguno de estos temas');

  return (
    <div className="w-full bg-white">
      {easyReading && (
        <section
          aria-label="Resumen sencillo de NutriDiversa te escucha"
          className="bg-[#EAF5EF] border-b border-[#1D3532]/20 py-5 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-4xl mx-auto flex items-start gap-3">
            <Info className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-[#20282E]">
              <p className="font-bold text-base text-[#1D3532]">
                Resumen sencillo de esta página:
              </p>
              <p className="text-base leading-relaxed max-w-[65ch]">
                Esta encuesta es completamente anónima. Se dirige a personas adultas que cuidan a niños,
                niñas y adolescentes autistas de 6 a 17 años. Queremos saber qué dudas e intereses
                tenéis sobre alimentación para decidir qué temas abordar en nuestros próximos recursos
                y actividades grupales.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Cabecera */}
      <section className="bg-[#F7F3EB] border-b border-[#E6E2D8] py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigateTo('/contacto')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D3532] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a Participa y Contacto</span>
            </button>
          </div>

          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532]">
              <MessageSquareHeart className="w-4 h-4 text-[#D96820]" aria-hidden="true" />
              <span>Encuesta anónima</span>
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#1D3532] leading-[1.15]">
              NutriDiversa te escucha: Alimentación y autismo
            </h1>

            <p className="text-base sm:text-[1.1rem] text-[#20282E] leading-[1.65] max-w-[65ch]">
              Esta encuesta se dirige a personas adultas que cuidan a niños, niñas y adolescentes
              autistas de <strong>6 a 17 años</strong>. Participar es voluntario y puedes dejar
              preguntas sin responder. Usaremos las respuestas para decidir qué temas abordar en
              nuestros recursos y actividades grupales.
            </p>

            <div className="bg-white rounded-2xl border border-[#E6E2D8] border-l-4 border-l-[#D96820] p-4 text-sm text-[#20282E]">
              <strong>Nota importante:</strong> Para decisiones sobre la alimentación o la salud de
              una persona concreta, consulta con el equipo sanitario que conoce el caso.
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Encuesta o Mensaje de Éxito */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-[#EAF5EF] border-2 border-[#1D3532] rounded-3xl p-8 sm:p-12 text-[#1D3532] space-y-6 text-center shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-[#1D3532] text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
              </div>

              <div className="space-y-3 max-w-xl mx-auto">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">¡Muchas gracias!</h2>
                <p className="text-lg font-bold leading-relaxed">
                  Gracias por compartir vuestra experiencia. Vuestras respuestas ayudarán a
                  NutriDiversa a elegir qué temas abordar primero.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('/')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#1D3532] text-white font-bold text-base hover:bg-[#A94F1D] transition-colors"
                >
                  Volver a la página principal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedQ1([]);
                    setSelectedQ2('');
                    setSelectedQ3('');
                    setSelectedQ4([]);
                    setSelectedQ5([]);
                  }}
                  className="min-h-[48px] px-6 py-3 rounded-xl border border-[#1D3532] bg-white text-[#1D3532] font-bold text-base hover:bg-[#F7F3EB] transition-colors"
                >
                  Enviar otra respuesta
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              {errorMessage && (
                <div role="alert" className="bg-[#A94F1D]/10 border border-[#A94F1D] text-[#A94F1D] p-4 rounded-xl font-bold text-sm">
                  {errorMessage}
                </div>
              )}

              {/* Pregunta 1 */}
              <fieldset className="bg-[#FFFDF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-8 space-y-4">
                <legend className="font-serif text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
                  1. Pensando en las últimas cuatro semanas, ¿qué temas relacionados con la
                  alimentación os han preocupado más?{' '}
                  <span className="text-xs font-sans font-normal text-[#5A6670] block mt-1">
                    (Selecciona hasta tres opciones)
                  </span>
                </legend>
                <div className="space-y-3 pt-2">
                  {q1Options.map((opt) => {
                    const checked = selectedQ1.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#EAF5EF] border-[#1D3532] font-bold text-[#1D3532]'
                            : 'bg-white border-[#E6E2D8] text-[#20282E] hover:bg-[#F7F3EB]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleQ1Change(opt)}
                          className="mt-1 w-5 h-5 rounded border-[#E6E2D8] text-[#1D3532] shrink-0"
                        />
                        <span className="text-base leading-snug">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Pregunta 2 (Oculta si en Q1 se marcó «Ninguno de estos temas») */}
              {!isNingunoQ1 && (
                <fieldset className="bg-[#FFFDF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-8 space-y-4">
                  <legend className="font-serif text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
                    2. En conjunto, ¿cuánto han afectado estas preocupaciones al día a día de vuestra
                    familia?{' '}
                    <span className="text-xs font-sans font-normal text-[#5A6670] block mt-1">
                      (Selecciona una opción)
                    </span>
                  </legend>
                  <div className="space-y-3 pt-2">
                    {q2Options.map((opt) => {
                      const checked = selectedQ2 === opt;
                      return (
                        <label
                          key={opt}
                          className={`flex items-center gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#EAF5EF] border-[#1D3532] font-bold text-[#1D3532]'
                              : 'bg-white border-[#E6E2D8] text-[#20282E] hover:bg-[#F7F3EB]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="pregunta_2"
                            checked={checked}
                            onChange={() => setSelectedQ2(opt)}
                            className="w-5 h-5 border-[#E6E2D8] text-[#1D3532] shrink-0"
                          />
                          <span className="text-base leading-snug">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* Pregunta 3 */}
              <fieldset className="bg-[#FFFDF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-8 space-y-4">
                <legend className="font-serif text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
                  3. Si NutriDiversa preparara un primer recurso, ¿qué tema te gustaría que abordara?{' '}
                  <span className="text-xs font-sans font-normal text-[#5A6670] block mt-1">
                    (Selecciona una opción)
                  </span>
                </legend>
                <div className="space-y-3 pt-2">
                  {q3Options.map((opt) => {
                    const checked = selectedQ3 === opt;
                    return (
                      <label
                        key={opt}
                        className={`flex items-center gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#EAF5EF] border-[#1D3532] font-bold text-[#1D3532]'
                            : 'bg-white border-[#E6E2D8] text-[#20282E] hover:bg-[#F7F3EB]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="pregunta_3"
                          checked={checked}
                          onChange={() => setSelectedQ3(opt)}
                          className="w-5 h-5 border-[#E6E2D8] text-[#1D3532] shrink-0"
                        />
                        <span className="text-base leading-snug">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Pregunta 4 */}
              <fieldset className="bg-[#FFFDF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-8 space-y-4">
                <legend className="font-serif text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
                  4. ¿Qué os dificulta encontrar o utilizar información sobre alimentación?{' '}
                  <span className="text-xs font-sans font-normal text-[#5A6670] block mt-1">
                    (Selecciona hasta dos opciones)
                  </span>
                </legend>
                <div className="space-y-3 pt-2">
                  {q4Options.map((opt) => {
                    const checked = selectedQ4.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#EAF5EF] border-[#1D3532] font-bold text-[#1D3532]'
                            : 'bg-white border-[#E6E2D8] text-[#20282E] hover:bg-[#F7F3EB]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleQ4Change(opt)}
                          className="mt-1 w-5 h-5 rounded border-[#E6E2D8] text-[#1D3532] shrink-0"
                        />
                        <span className="text-base leading-snug">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Pregunta 5 */}
              <fieldset className="bg-[#FFFDF8] rounded-2xl border border-[#E6E2D8] p-6 sm:p-8 space-y-4">
                <legend className="font-serif text-lg sm:text-xl font-bold text-[#1D3532] leading-snug">
                  5. ¿En qué formato te resultaría más útil recibir información?{' '}
                  <span className="text-xs font-sans font-normal text-[#5A6670] block mt-1">
                    (Selecciona hasta dos opciones)
                  </span>
                </legend>
                <div className="space-y-3 pt-2">
                  {q5Options.map((opt) => {
                    const checked = selectedQ5.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex items-start gap-3.5 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#EAF5EF] border-[#1D3532] font-bold text-[#1D3532]'
                            : 'bg-white border-[#E6E2D8] text-[#20282E] hover:bg-[#F7F3EB]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleQ5Change(opt)}
                          className="mt-1 w-5 h-5 rounded border-[#E6E2D8] text-[#1D3532] shrink-0"
                        />
                        <span className="text-base leading-snug">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="bg-[#F7F3EB] rounded-2xl border border-[#E6E2D8] p-6 text-sm text-[#20282E] space-y-2">
                <p className="font-bold text-[#1D3532]">Garantía de anonimato total:</p>
                <p>
                  Esta encuesta está diseñada para ser completamente anónima desde el origen. No se
                  recogen correos electrónicos, nombres, municipios, edades exactas, diagnósticos ni
                  archivos adjuntos.
                </p>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[52px] px-8 py-4 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-lg transition-colors shadow-sm"
                >
                  Enviar respuestas
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
