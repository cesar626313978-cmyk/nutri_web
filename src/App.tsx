import React from 'react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/views/HomeView';
import { QueHacemosView } from './components/views/QueHacemosView';
import { ProyectoView } from './components/views/ProyectoView';
import { GuiasView } from './components/views/GuiasView';
import { AsociacionView } from './components/views/AsociacionView';
import { ContactoView } from './components/views/ContactoView';
import { TeEscuchaView } from './components/views/TeEscuchaView';
import {
  TransparenciaView,
  AvisoLegalView,
  PrivacidadView,
  CookiesView,
  AccesibilidadView,
} from './components/views/LegalAndTransparenciaViews';

const MainAppContent: React.FC = () => {
  const { activeRoute } = useAccessibility();

  const renderView = () => {
    switch (activeRoute) {
      case '/':
        return <HomeView showPilotInHero={true} />;
      case '/que-hacemos':
        return <QueHacemosView />;
      case '/biblioteca':
      case '/recursos':
      case '/guias':
        return <GuiasView />;
      case '/proyecto':
        return <ProyectoView />;
      case '/participa':
      case '/contacto':
        return <ContactoView />;
      case '/nutridiversa-te-escucha':
      case '/te-escucha':
        return <TeEscuchaView />;
      case '/conocenos':
      case '/asociacion':
        return <AsociacionView />;
      case '/transparencia':
        return <TransparenciaView />;
      case '/privacidad':
        return <PrivacidadView />;
      case '/aviso-legal':
        return <AvisoLegalView />;
      case '/cookies':
        return <CookiesView />;
      case '/accesibilidad':
        return <AccesibilidadView />;
      default:
        return <HomeView showPilotInHero={true} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#20282E] transition-colors">
      <Header />

      <main id="main-content" className="flex-grow focus:outline-none" tabIndex={-1}>
        {renderView()}
      </main>

      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AccessibilityProvider>
      <MainAppContent />
    </AccessibilityProvider>
  );
}

export default App;
