import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SDGIcon } from '../components/sdg/SDGIcon';
import { SDGGuideModal } from '../components/modals/SDGGuideModal';
import { SDGInfoModal } from '../components/modals/SDGInfoModal';
import { designSystem } from '../styles/components';
import { useImagePreloader } from '../hooks/useImagePreloader';

export const Landing = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSDGGuideModalOpen, setIsSDGGuideModalOpen] = useState(false);
  const [isSDGInfoModalOpen, setIsSDGInfoModalOpen] = useState(false);
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Preload hero background image
  const heroImageUrl = 'https://amazonia.exame.com/wp-content/uploads/2021/09/GettyImages-1257653584.jpg';
  const { isLoaded: heroLoaded } = useImagePreloader({ src: heroImageUrl });

  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(target.getAttribute('href')!);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const handleSDGClick = (sdg: number) => {
    setSelectedSDG(sdg);
    setIsSDGInfoModalOpen(true);
  };

  return (
    <div className="bg-gray-50 text-gray-900 antialiased">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md fixed top-0 left-0 right-0 z-30 shadow-lg border-b border-gray-200">
        <div className="container mx-auto flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate('/')} className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-divino-blue rounded-lg flex items-center justify-center">
              <span className="text-white text-2xl font-bold">#</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-divino-blue">#édivino</span>
          </button>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#proposito" className="text-gray-700 hover:text-divino-blue transition-colors">Propósito</a>
            <a href="#ods" className="text-gray-700 hover:text-divino-blue transition-colors">ODS</a>
            <a href="#contato" className="text-gray-700 hover:text-divino-blue transition-colors">Contato</a>
          </nav>
          <Button
            onClick={() => navigate('/login')}
            variant="primary"
            size="small"
            className="hidden md:inline-flex"
          >
            Login
          </Button>
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm fixed inset-0 z-40 overflow-hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8 text-xl px-4">
            <button
              onClick={toggleMobileMenu}
              className="absolute top-6 right-4 p-2 text-gray-700 touch-manipulation"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <a
              href="#proposito"
              className="text-gray-700 hover:text-divino-blue transition-colors touch-manipulation py-2 px-4 rounded-lg"
              onClick={toggleMobileMenu}
            >
              Propósito
            </a>
            <a
              href="#ods"
              className="text-gray-700 hover:text-divino-blue transition-colors touch-manipulation py-2 px-4 rounded-lg"
              onClick={toggleMobileMenu}
            >
              ODS
            </a>
            <a
              href="#contato"
              className="text-gray-700 hover:text-divino-blue transition-colors touch-manipulation py-2 px-4 rounded-lg"
              onClick={toggleMobileMenu}
            >
              Contato
            </a>
            <Button
              onClick={() => { toggleMobileMenu(); navigate('/login'); }}
              variant="primary"
              size="large"
              className="mt-8 w-full max-w-xs"
            >
              Login
            </Button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        {/* Hero Section - Redesigned for cleaner, more impactful experience */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-background pt-20">
          {/* Background image with fade-in effect when loaded */}
          <div className={`absolute inset-0 hero-bg-fade${heroLoaded ? ' loaded' : ''}`} aria-hidden="true" />
          
          
          
          {/* Subtle animated elements for visual interest */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-divino-cyan/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-divino-blue/5 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          {/* Main content container */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            {/* Main heading with improved typography */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-divino-blue mb-6 animate-fade-in-up animation-delay-200">
              Conectamos sonhos para{' '}
              <span className="text-divino-cyan">
                transformar realidades
              </span>
            </h1>

            {/* Subtitle with better spacing */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-12 animate-fade-in-up animation-delay-300">
              A plataforma que estrutura e promove projetos ESG, aproximando investidores do terceiro setor para gerar impacto socioambiental real e mensurável no Brasil.
            </p>

            {/* Primary CTA with enhanced styling */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-scale-in animation-delay-400">
              <Button
                onClick={() => navigate('/projects')}
                variant="primary"
                size="large"
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover-lift"
              >
                Explorar Projetos
              </Button>
              <Button
                onClick={() => navigate('/#proposito')}
                variant="secondary"
                size="large"
                className="w-full sm:w-auto px-8 py-4 text-lg font-medium hover-lift"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Actions Section - Separated for cleaner hero */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold text-divino-blue mb-2">
                Comece sua jornada
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Escolha como você quer participar do impacto social
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <button
                onClick={() => navigate('/login')}
                className="group flex items-center justify-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-divino-blue/30 hover:shadow-md transition-all duration-300 bg-white hover-lift"
              >
                <div className="w-10 h-10 bg-divino-blue/10 rounded-lg flex items-center justify-center group-hover:bg-divino-blue/20 transition-colors group-hover:scale-110">
                  <svg className="w-5 h-5 text-divino-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="font-medium text-divino-blue group-hover:text-divino-blue/80 transition-colors">Fazer Login</div>
                  <div className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">Acesse sua conta</div>
                </div>
              </button>

              <button
                onClick={() => navigate('/register/beneficiary')}
                className="group flex items-center justify-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-divino-cyan/30 hover:shadow-md transition-all duration-300 bg-white hover-lift"
              >
                <div className="w-10 h-10 bg-divino-cyan/10 rounded-lg flex items-center justify-center group-hover:bg-divino-cyan/20 transition-colors group-hover:scale-110">
                  <svg className="w-5 h-5 text-divino-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="font-medium text-divino-blue group-hover:text-divino-blue/80 transition-colors">Cadastrar Organização</div>
                  <div className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">Apresente seu projeto</div>
                </div>
              </button>

              <button
                onClick={() => navigate('/register/investor')}
                className="group flex items-center justify-center gap-3 p-4 rounded-xl border border-gray-200 hover:border-divino-blue/30 hover:shadow-md transition-all duration-300 bg-white hover-lift"
              >
                <div className="w-10 h-10 bg-divino-blue/10 rounded-lg flex items-center justify-center group-hover:bg-divino-blue/20 transition-colors group-hover:scale-110">
                  <svg className="w-5 h-5 text-divino-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="font-medium text-divino-blue group-hover:text-divino-blue/80 transition-colors">Cadastrar Investidor</div>
                  <div className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">Invista em impacto</div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Purpose Section */}
        <section id="proposito" className="py-16 md:py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-divino-blue">
                Impacto com <span className="text-divino-cyan">estratégia e transparência.</span>
              </h2>
              <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                Nossa plataforma foi desenhada para dar segurança e visibilidade em cada etapa do investimento social.
              </p>
            </div>
            <div className="mt-16 grid md:grid-cols-3 gap-8 lg:gap-12">
              <Card className="bg-gray-50 hover:border-divino-blue hover:shadow-lg transition-all">
                <div className="bg-divino-cyan/10 inline-flex p-3 rounded-lg">
                  <svg className="h-6 w-6 text-divino-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-divino-blue">Projetos Verificados</h3>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Invista com a segurança de que seu recurso está em projetos com curadoria e impacto socioambiental mensurado.
                </p>
              </Card>
              <Card className="bg-gray-50 hover:border-divino-blue hover:shadow-lg transition-all">
                <div className="bg-divino-cyan/10 inline-flex p-3 rounded-lg">
                  <svg className="h-6 w-6 text-divino-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-divino-blue">Acompanhamento Detalhado</h3>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Acesse dashboards completos e acompanhe em tempo real o andamento e o retorno de cada iniciativa.
                </p>
              </Card>
              <Card className="bg-gray-50 hover:border-divino-blue hover:shadow-lg transition-all">
                <div className="bg-divino-cyan/10 inline-flex p-3 rounded-lg">
                  <svg className="h-6 w-6 text-divino-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h2m6-4v4m0 0l-4-4m4 4l4-4" />
                  </svg>
                </div>
                <h3 className="mt-6 text-xl font-bold text-divino-blue">Comunicação Facilitada</h3>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Uma ponte direta e eficiente entre sua empresa e as organizações do terceiro setor, fortalecendo parcerias.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* SDG Section - Using Design System */}
        <section id="ods" className="py-16 md:py-24 bg-gray-50 overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-divino-blue/10 px-4 py-2 rounded-full mb-4">
                <svg className="w-5 h-5 text-divino-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-divino-blue font-medium text-sm">Alinhados com os Objetivos Globais</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight text-divino-blue">
                Impacto Baseado nos <span className="text-divino-cyan">ODSs</span>
              </h2>
              <p className="max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed">
                Todos os projetos na plataforma #édivino são alinhados aos <strong>Objetivos de Desenvolvimento Sustentável (ODSs)</strong> da ONU,
                garantindo que seus investimentos contribuam para um futuro mais justo e sustentável.
              </p>
            </div>

            {/* Key SDG Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              <Card className="text-center bg-white">
                <div className="text-3xl font-bold text-divino-blue mb-2">17</div>
                <div className="text-sm text-gray-600">Objetivos Globais</div>
              </Card>
              <Card className="text-center bg-white">
                <div className="text-3xl font-bold text-divino-blue mb-2">169</div>
                <div className="text-sm text-gray-600">Metas Específicas</div>
              </Card>
              <Card className="text-center bg-white">
                <div className="text-3xl font-bold text-divino-blue mb-2">2030</div>
                <div className="text-sm text-gray-600">Prazo Global</div>
              </Card>
              <Card className="text-center bg-white">
                <div className="text-3xl font-bold text-divino-blue mb-2">100%</div>
                <div className="text-sm text-gray-600">Projetos Alinhados</div>
              </Card>
            </div>

            {/* Featured SDGs Grid - Using Design System */}
            <div className="mb-12">
              <h3 className={`${designSystem.heading.h3} mb-8 text-center`}>
                ODSs Mais Apoiados na Plataforma
              </h3>
              <div className={`${designSystem.responsive.gridSixCol} max-w-full`}>
                {/* Top 6 SDGs with design system integration */}
                {[1, 4, 8, 10, 11, 13].map((sdg) => (
                  <div
                    key={sdg}
                    className="cursor-pointer transform hover:scale-105 transition-transform duration-300"
                    onClick={() => handleSDGClick(sdg)}
                  >
                    <Card className="group flex flex-col items-center hover:border-divino-blue hover:shadow-lg transition-all duration-300 bg-white h-40 justify-center">
                      <SDGIcon sdg={sdg} size="lg" className="mb-3" />
                      <div className="text-center px-2">
                        <p className={`${designSystem.heading.caption} font-semibold text-divino-blue mb-1`}>
                          ODS {sdg}
                        </p>
                        <p className={`${designSystem.heading.small} text-gray-600 leading-tight text-xs`}>
                          {sdg === 1 && 'Erradicação da Pobreza'}
                          {sdg === 4 && 'Educação de Qualidade'}
                          {sdg === 8 && 'Trabalho Decente'}
                          {sdg === 10 && 'Redução das Desigualdades'}
                          {sdg === 11 && 'Cidades Sustentáveis'}
                          {sdg === 13 && 'Ação Contra a Mudança do Clima'}
                        </p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={() => setIsSDGGuideModalOpen(true)}
                  variant="primary"
                  size="large"
                  className="font-bold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
                >
                  Saiba Mais sobre os ODSs
                </Button>
                <Button
                  onClick={() => navigate('/projects?filter=featured')}
                  variant="secondary"
                  size="large"
                  className="font-medium"
                >
                  Ver Projetos em Destaque
                </Button>
              </div>
              <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-sm">
                Entenda como cada projeto na plataforma contribui para os Objetivos de Desenvolvimento Sustentável da ONU
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contato" className="bg-divino-blue py-16 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <button onClick={() => navigate('/')} className="inline-flex items-center space-x-3 justify-center mb-8">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-divino-blue text-2xl font-bold">#</span>
            </div>
            <span className="text-white text-xl font-bold tracking-tight">#édivino</span>
          </button>
          <p className="leading-relaxed text-gray-200 mb-8">
            Conectamos sonhos para transformar realidades.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm mb-8">
            <button
              onClick={() => navigate('/projects')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Projetos
            </button>
            <button
              onClick={() => navigate('/companies')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Empresas
            </button>
            <button
              onClick={() => navigate('/login')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register/beneficiary')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Cadastro
            </button>
          </div>
          <p className="text-sm text-gray-300">&copy; 2024 É Divino. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* SDG Guide Modal - React Interactive Feature */}
      <SDGGuideModal
        isOpen={isSDGGuideModalOpen}
        onClose={() => setIsSDGGuideModalOpen(false)}
      />

      {/* SDG Info Modal - Individual SDG Details */}
      <SDGInfoModal
        isOpen={isSDGInfoModalOpen}
        sdg={selectedSDG}
        onClose={() => setIsSDGInfoModalOpen(false)}
        onSdgChange={(sdg) => setSelectedSDG(sdg)}
      />
    </div>
  );
}; 