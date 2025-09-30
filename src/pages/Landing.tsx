import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { SDGIcon } from '../components/sdg/SDGIcon';
import { SDGGuideModal } from '../components/modals/SDGGuideModal';
import { SDGInfoModal } from '../components/modals/SDGInfoModal';
import { designSystem } from '../styles/components';
import { useImagePreloader } from '../hooks/useImagePreloader';
import { MagnifyingGlassIcon, ShieldCheckIcon, ChartBarIcon, PlusIcon } from '@heroicons/react/24/outline';
import { Navbar, Footer } from '../components/layout';

export const Landing = () => {
  const navigate = useNavigate();
  const [isSDGGuideModalOpen, setIsSDGGuideModalOpen] = useState(false);
  const [isSDGInfoModalOpen, setIsSDGInfoModalOpen] = useState(false);
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);
  const SHOW_FEATURED_PROJECTS = false;


  // Preload hero background image
  const heroImageUrl = 'https://res.cloudinary.com/dy6bnrlll/image/upload/v1758763614/GettyImages-1257653584_twt6wv.jpg';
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
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased flex flex-col">
      {/* Header - use design system Navbar */}
      <Navbar useLightOnTransparent />

      {/* Navbar handles its own mobile menu */}

      {/* Main Content - flex-1 makes it grow to fill available space */}
      <main className="flex-1">
        {/* Hero Section - Optimized for legibility and conversion */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden hero-background pt-20">
          {/* Background image with fade-in effect when loaded */}
          <div className={`absolute inset-0 hero-bg-fade${heroLoaded ? ' loaded' : ''}`} aria-hidden="true" />
          
          
          
          {/* Subtle animated elements for visual interest */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-divino-cyan/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-divino-blue/5 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          {/* Main content container */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
            {/* Main heading with improved typography and white text over dark overlay */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white mb-6 animate-fade-in-up animation-delay-200">
              Conectamos sonhos para{' '}
              <span className="text-divino-cyan">
                transformar realidades
              </span>
            </h1>

            {/* Subtitle with better spacing and contrast */}
            <p className="text-base sm:text-lg md:text-xl text-gray-100/90 leading-relaxed max-w-3xl mx-auto mb-12 animate-fade-in-up animation-delay-300">
              A plataforma que estrutura e promove projetos ESG, aproximando investidores do terceiro setor para gerar impacto socioambiental real e mensurável no Brasil.
            </p>

            {/* Primary and secondary CTAs with clear hierarchy */}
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
                onClick={() => navigate('/#como-funciona')}
                variant="outlineDark"
                size="large"
                className="w-full sm:w-auto px-8 py-4 text-lg font-medium hover-lift bg-white/15"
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

        {/* How It Works Section */}
        <section id="como-funciona" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-divino-blue">Como Funciona</h2>
              <p className="mt-3 text-gray-600">Três passos simples para gerar impacto real</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="bg-gray-50 h-full">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-divino-blue/10 flex items-center justify-center mb-3">
                    <MagnifyingGlassIcon className="w-6 h-6 text-divino-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-divino-blue">Descubra Projetos</h3>
                  <p className="mt-2 text-gray-600">Explore iniciativas alinhadas aos ODSs e à sua tese de impacto.</p>
                </div>
              </Card>
              <Card className="bg-gray-50 h-full">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-divino-blue/10 flex items-center justify-center mb-3">
                    <ShieldCheckIcon className="w-6 h-6 text-divino-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-divino-blue">Invista com Confiança</h3>
                  <p className="mt-2 text-gray-600">Transparência e governança em cada etapa para decisões seguras.</p>
                </div>
              </Card>
              <Card className="bg-gray-50 h-full">
                <div className="flex flex-col items-center text-center p-4">
                  <div className="w-12 h-12 rounded-lg bg-divino-blue/10 flex items-center justify-center mb-3">
                    <ChartBarIcon className="w-6 h-6 text-divino-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-divino-blue">Acompanhe o Impacto</h3>
                  <p className="mt-2 text-gray-600">Dashboards e relatórios para mensurar resultados e aprendizados.</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Projects Section (hidden for now) */}
        {SHOW_FEATURED_PROJECTS && (
          <section className="py-16 md:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-divino-blue">Projetos em Destaque</h2>
                <Button variant="secondary" size="small" onClick={() => navigate('/projects?filter=featured')}>Ver todos</Button>
              </div>
              <div className="-mx-4 px-4 overflow-x-auto scrollbar-hide">
                <div className="flex gap-4">
                  {[1,2,3,4].map((i) => (
                    <Card key={i} className="min-w-[260px] w-72 bg-white">
                      <div className="h-40 w-full bg-gray-200 rounded-lg mb-3" />
                      <div className="px-3 pb-3">
                        <h3 className="text-lg font-semibold text-divino-blue truncate">Projeto Exemplo {i}</h3>
                        <p className="text-sm text-gray-600 mb-3">Meta: R$ 20.000</p>
                        <Button variant="primary" size="small" className="w-full" onClick={() => navigate('/login')}>Ver Projeto</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Social Proof & Trust Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h3 className="text-sm uppercase tracking-wider text-gray-500">Com a confiança de:</h3>
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-4 items-center">
                {[1,2,3,4,5,6].map((i) => (
                  <div key={i} className="h-10 bg-gray-100 rounded-md border border-gray-200" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {[{q:'A plataforma trouxe transparência e eficiência para nossos investimentos em impacto.',a:'Maria Souza',t:'Diretora de ESG'}, {q:'Finalmente conseguimos medir resultados de forma objetiva e comunicar melhor nossa contribuição.',a:'João Pereira',t:'Gestor de Projetos'}].map((t, idx) => (
                <Card key={idx} className="bg-gray-50">
                  <div className="p-4">
                    <p className="text-gray-700 italic">“{t.q}”</p>
                    <div className="mt-3 text-sm text-gray-600">
                      <span className="font-semibold text-divino-blue">{t.a}</span> • {t.t}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-divino-blue text-center mb-8">Perguntas Frequentes</h2>
            <div className="space-y-4">
              {[
                {q:'O que é a plataforma #édivino?', a:'É um ambiente que conecta projetos de impacto a investidores e apoiadores, com transparência e governança.'},
                {q:'Como os projetos são verificados?', a:'Passam por curadoria e critérios de elegibilidade alinhados aos ODSs e boas práticas ESG.'},
                {q:'Posso acompanhar os resultados?', a:'Sim. Painéis e relatórios permitem acompanhar indicadores, marcos e evidências.'},
                {q:'É necessário ser empresa para investir?', a:'Não. Pessoas físicas e jurídicas podem apoiar conforme regras e disponibilidade.'},
              ].map((item, i) => (
                <details key={i} className="group bg-white border border-gray-200 rounded-xl p-4">
                  <summary className="cursor-pointer list-none flex items-center justify-between">
                    <span className="font-semibold text-divino-blue">{item.q}</span>
                    <PlusIcon className="ml-2 w-5 h-5 text-gray-500 group-open:rotate-45 transition-transform" />
                  </summary>
                  <p className="mt-3 text-gray-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 md:py-24 bg-divino-blue">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Pronto para transformar realidades?</h2>
            <Button onClick={() => navigate('/projects')} variant="accent" size="large" className="px-8 py-4 text-lg font-bold">Explorar Projetos</Button>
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

      {/* Footer (also used globally via Layout) */}
      <Footer />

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