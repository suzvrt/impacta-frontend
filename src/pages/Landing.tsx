import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Layout } from '../components/layout/Layout';
import { SDGIcon } from '../components/sdg/SDGIcon';
import { SDGGuideModal } from '../components/modals/SDGGuideModal';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';

export const Landing = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [isSDGGuideModalOpen, setIsSDGGuideModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
      <div className="min-h-screen relative overflow-hidden -mt-24 pt-24">
        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          <div className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            
            {/* Animated Title */}
            <div className="mb-8">
              <h1 className={`${designSystem.heading.hero} mb-4 animate-gradient-x`}>
                {messages.landing.hero.title}
              </h1>
            </div>
            
            {/* Animated Subtitle */}
            <p className={`${designSystem.heading.lead} mb-12 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              {messages.landing.hero.subtitle}
            </p>

            {/* Prominent Login Section for Existing Users */}
            <div className={`mb-12 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <p className={`${designSystem.heading.bodyLarge} text-navy/70 mb-4`}>
                Já possui uma conta?
              </p>
              <Button
                onClick={() => navigate('/login')}
                variant="accent"
                className="group relative px-8 sm:px-10 py-4 shadow-lg hover:shadow-lg hover:scale-105 transform-gpu"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Fazer Login
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Button>
            </div>

            {/* Enhanced Project Exploration Section */}
            <div>
              <Card className={`max-w-6xl mx-auto mb-16 transition-all duration-1000 delay-450 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`} size="lg">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-navy/10 to-impact-50/30 px-4 py-2 rounded-full mb-4 border border-impact-200/20">
                  <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-navy font-medium text-sm">Descubra Oportunidades de Impacto</span>
                </div>
                <h2 className={`${designSystem.heading.h1} mb-6 leading-tight`}>
                  <span className="text-navy">
                    Explore Projetos Transformadores
                  </span>
                </h2>
                <p className={`${designSystem.heading.subtitle} mb-8 max-w-3xl mx-auto`}>
                  Conectamos investidores a projetos que geram impacto positivo real na sociedade e no meio ambiente.
                </p>
              </div>

              {/* Featured Project Categories */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {/* Social Assistance Category */}
                <Card
                  variant="default"
                  interactive={true}
                  size="md"
                  className={`${designSystem.categories.card.base} ${designSystem.categories.social.background} ${designSystem.categories.social.border}`}
                >
                  <div className={designSystem.categories.card.base}>
                    {/* Header section with fixed height */}
                    <div className={designSystem.categories.card.header}>
                      <div className={`${designSystem.categories.card.icon} ${designSystem.categories.social.icon}`}>
                        <svg className={`${designSystem.icon.lg} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                      <div className={designSystem.categories.card.content}>
                        <h3 className={`${designSystem.categories.card.title} ${designSystem.categories.social.title}`}>Desenvolvimento Social</h3>
                        <p className={`${designSystem.heading.caption} ${designSystem.categories.social.count}`}>45 projetos ativos</p>
                      </div>
                    </div>
                    
                    {/* Description section - grows to fill space */}
                    <div className={designSystem.categories.card.description}>
                      <p className={`${designSystem.heading.body} ${designSystem.categories.card.text} ${designSystem.categories.social.text}`}>
                        Projetos focados em apoio a comunidades vulneráveis e inclusão social
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Education Category */}
                <Card
                  variant="default"
                  interactive={true}
                  size="md"
                  className={`${designSystem.categories.card.base} ${designSystem.categories.education.background} ${designSystem.categories.education.border}`}
                >
                  <div className={designSystem.categories.card.base}>
                    {/* Header section with fixed height */}
                    <div className={designSystem.categories.card.header}>
                      <div className={`${designSystem.categories.card.icon} ${designSystem.categories.education.icon}`}>
                        <svg className={`${designSystem.icon.lg} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <div className={designSystem.categories.card.content}>
                        <h3 className={`${designSystem.categories.card.title} ${designSystem.categories.education.title}`}>Educação</h3>
                        <p className={`${designSystem.heading.caption} ${designSystem.categories.education.count}`}>38 projetos ativos</p>
                      </div>
                    </div>
                    
                    {/* Description section - grows to fill space */}
                    <div className={designSystem.categories.card.description}>
                      <p className={`${designSystem.heading.body} ${designSystem.categories.card.text} ${designSystem.categories.education.text}`}>
                        Iniciativas de ensino, capacitação profissional e desenvolvimento educacional
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Environment Category */}
                <Card
                  variant="default"
                  interactive={true}
                  size="md"
                  className={`${designSystem.categories.card.base} ${designSystem.categories.environment.background} ${designSystem.categories.environment.border}`}
                >
                  <div className={designSystem.categories.card.base}>
                    {/* Header section with fixed height */}
                    <div className={designSystem.categories.card.header}>
                      <div className={`${designSystem.categories.card.icon} ${designSystem.categories.environment.icon}`}>
                        <svg className={`${designSystem.icon.lg} text-white`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <div className={designSystem.categories.card.content}>
                        <h3 className={`${designSystem.categories.card.title} ${designSystem.categories.environment.title}`}>Meio Ambiente</h3>
                        <p className={`${designSystem.heading.caption} ${designSystem.categories.environment.count}`}>29 projetos ativos</p>
                      </div>
                    </div>
                    
                    {/* Description section - grows to fill space */}
                    <div className={designSystem.categories.card.description}>
                      <p className={`${designSystem.heading.body} ${designSystem.categories.card.text} ${designSystem.categories.environment.text}`}>
                        Preservação ambiental, sustentabilidade e consciência ecológica
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  onClick={() => navigate('/projects')}
                  variant="primary"
                  className="group relative px-8 sm:px-12 py-4 sm:py-5 font-semibold shadow-2xl hover:shadow-lg hover:scale-105 transform-gpu text-base sm:text-lg hover:shadow-impact-500/20 border-b-2 border-impact-500/20"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    {messages.landing.hero.exploreProjects}
                    <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Button>
                
                <Button
                  onClick={() => navigate('/projects?filter=featured')}
                  variant="outline"
                  className="group relative px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    Ver Projetos em Destaque
                  </span>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 pt-8 border-t border-navy/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className={`${designSystem.heading.h3} text-navy mb-1`}>150+</div>
                    <div className={`${designSystem.heading.caption} text-navy/80`}>Projetos Ativos</div>
                  </div>
                  <div>
                    <div className={`${designSystem.heading.h3} text-impact-600 mb-1`}>95%</div>
                    <div className={`${designSystem.heading.caption} text-navy/80`}>Taxa de Sucesso</div>
                  </div>
                  <div>
                    <div className={`${designSystem.heading.h3} text-navy mb-1`}>R$ 2.5M</div>
                    <div className={`${designSystem.heading.caption} text-navy/80`}>Já Investidos</div>
                  </div>
                  <div>
                    <div className={`${designSystem.heading.h3} text-impact-600 mb-1`}>50K+</div>
                    <div className={`${designSystem.heading.caption} text-navy/80`}>Vidas Impactadas</div>
                  </div>
                </div>
              </div>
            </Card>
            </div>

            {/* SDG Section - New */}
            <Card className={`max-w-6xl mx-auto mb-16 transition-all duration-1000 delay-475 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} size="lg">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-navy/10 px-4 py-2 rounded-full mb-4">
                  <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-navy font-medium text-sm">Alinhados com os Objetivos Globais</span>
                </div>
                <h2 className={`${designSystem.heading.h1} mb-6 leading-tight`}>
                  <span className="text-navy">
                    Impacto Baseado nos ODSs
                  </span>
                </h2>
                <p className={`${designSystem.heading.subtitle} mb-8 max-w-4xl mx-auto`}>
                  Todos os projetos na plataforma É Divino são alinhados aos <strong>Objetivos de Desenvolvimento Sustentável (ODSs)</strong> da ONU, 
                  garantindo que seus investimentos contribuam para um futuro mais justo e sustentável.
                </p>
              </div>

              {/* Key SDG Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <div className="text-center p-4 bg-navy/5 rounded-xl">
                  <div className={`${designSystem.heading.h3} text-navy mb-1`}>17</div>
                  <div className={`${designSystem.heading.caption} text-navy/80`}>Objetivos Globais</div>
                </div>
                <div className="text-center p-4 bg-navy/5 rounded-xl">
                  <div className={`${designSystem.heading.h3} text-navy mb-1`}>169</div>
                  <div className={`${designSystem.heading.caption} text-navy/80`}>Metas Específicas</div>
                </div>
                <div className="text-center p-4 bg-navy/5 rounded-xl">
                  <div className={`${designSystem.heading.h3} text-navy mb-1`}>2030</div>
                  <div className={`${designSystem.heading.caption} text-navy/80`}>Prazo Global</div>
                </div>
                <div className="text-center p-4 bg-impact-50/30 rounded-xl border border-impact-200/30">
                  <div className={`${designSystem.heading.h3} text-impact-600 mb-1`}>100%</div>
                  <div className={`${designSystem.heading.caption} text-navy/80`}>Projetos Alinhados</div>
                </div>
              </div>

              {/* Featured SDGs Grid */}
              <div className="mb-8">
                <h3 className={`${designSystem.heading.h3} mb-6 text-center`}>
                  ODSs Mais Apoiados na Plataforma
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                  {/* Top 6 SDGs based on project focus */}
                  {[1, 4, 8, 10, 11, 13].map((sdg) => (
                    <div
                      key={sdg}
                      className="group flex flex-col items-center p-4 bg-white border border-navy/20 rounded-xl hover:border-navy/40 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                      onClick={() => setIsSDGGuideModalOpen(true)}
                    >
                      <SDGIcon sdg={sdg} size="lg" className="mb-3" />
                      <div className="text-center">
                        <p className={`${designSystem.heading.caption} font-semibold text-navy mb-1`}>
                          ODS {sdg}
                        </p>
                        <p className={`${designSystem.heading.small} text-navy/70 leading-tight`}>
                          {sdg === 1 && 'Erradicação da Pobreza'}
                          {sdg === 4 && 'Educação de Qualidade'}
                          {sdg === 8 && 'Trabalho Decente'}
                          {sdg === 10 && 'Redução das Desigualdades'}
                          {sdg === 11 && 'Cidades Sustentáveis'}
                          {sdg === 13 && 'Ação Contra a Mudança do Clima'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center pt-6 border-t border-navy/20">
                <Button
                  onClick={() => setIsSDGGuideModalOpen(true)}
                  variant="outline"
                  className="group relative px-6 sm:px-8 py-4 text-sm sm:text-base mb-4"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Conhecer Todos os 17 ODSs
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Button>
                <p className={`${designSystem.heading.small} text-navy/70 max-w-2xl mx-auto`}>
                  Entenda como cada projeto na plataforma contribui para os Objetivos de Desenvolvimento Sustentável da ONU
                </p>
              </div>
            </Card>

            {/* Enhanced Registration Flow - Mobile-First Optimized */}
            <Card className={`max-w-6xl mx-auto mb-16 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} size="lg">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className={`${designSystem.heading.h1} mb-4`}>
                  Cadastre-se e Faça Parte da Transformação
                </h2>
                <p className={`${designSystem.heading.subtitle} max-w-4xl mx-auto`}>
                  Escolha o tipo de cadastro que melhor representa você e comece a fazer a diferença hoje mesmo.
                </p>
              </div>
              
              {/* Registration Options - Mobile-First Layout */}
              <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8">
                {/* Beneficiary Company Registration */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500/8 to-primary-600/12 border-2 border-primary-200/50 hover:border-primary-400/60 transition-all duration-300 cursor-pointer"
                     onClick={() => navigate('/register/beneficiary-company')}>
                  
                  {/* Mobile-optimized header */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <h3 className={`${designSystem.heading.h4} mb-2`}>Empresa Beneficiária</h3>
                        <p className={`${designSystem.heading.body} text-primary-900/70`}>Para organizações que executam projetos de impacto</p>
                      </div>
                    </div>

                    {/* Features list - Mobile optimized */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Cadastrar projetos sociais</span>
                      </div>
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Buscar investimentos</span>
                      </div>
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Acompanhar resultados</span>
                      </div>
                    </div>

                    {/* Mobile-friendly button */}
                    <Button
                      variant="primary"
                      className="w-full py-4 font-semibold rounded-xl shadow-lg transition-all duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/register/beneficiary-company');
                      }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <span className="sm:hidden">Cadastrar Beneficiária</span>
                        <span className="hidden sm:inline">Cadastrar Empresa Beneficiária</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </Button>
                  </div>
                </div>

                {/* Investor Company Registration */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900/8 to-primary-900/12 border-2 border-primary-900/20 hover:border-primary-900/40 transition-all duration-300 cursor-pointer"
                     onClick={() => navigate('/register/investor-company')}>
                  
                  {/* Mobile-optimized header */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary-900 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <h3 className={`${designSystem.heading.h4} mb-2`}>Empresa Investidora</h3>
                        <p className={`${designSystem.heading.body} text-primary-900/70`}>Para organizações que investem em projetos de impacto</p>
                      </div>
                    </div>

                    {/* Features list - Mobile optimized */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Explorar projetos verificados</span>
                      </div>
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Investir com impacto</span>
                      </div>
                      <div className="flex items-center gap-3 text-primary-900/80">
                        <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={designSystem.heading.body}>Mensurar resultados</span>
                      </div>
                    </div>

                    {/* Mobile-friendly button */}
                    <Button
                      variant="secondary"
                      className="w-full py-4 font-semibold rounded-xl shadow-lg transition-all duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/register/investor-company');
                      }}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <span className="sm:hidden">Cadastrar Investidora</span>
                        <span className="hidden sm:inline">Cadastrar Empresa Investidora</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Quick info section - Mobile optimized */}
              <div className="mt-8 pt-6 border-t border-primary-200">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="bg-primary-50/50 rounded-lg p-3">
                    <div className={`${designSystem.heading.h5} text-primary-600`}>100% Gratuito</div>
                    <div className={`${designSystem.heading.small} text-primary-700`}>Sem taxas de cadastro</div>
                  </div>
                  <div className="bg-primary-50/50 rounded-lg p-3">
                    <div className={`${designSystem.heading.h5} text-primary-600`}>Verificação Rápida</div>
                    <div className={`${designSystem.heading.small} text-primary-700`}>Aprovação em até 48h</div>
                  </div>
                  <div className="bg-primary-50/50 rounded-lg p-3">
                    <div className={`${designSystem.heading.h5} text-primary-600`}>Suporte Completo</div>
                    <div className={`${designSystem.heading.small} text-primary-700`}>Acompanhamento personalizado</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Platform Features Info Card */}
            <Card className={`max-w-6xl mx-auto mb-16 transition-all duration-1000 delay-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} size="lg">
              <p className={`${designSystem.heading.bodyLarge} text-primary-900/80 mb-8`}>
                {messages.landing.hero.description}
              </p>
              
              {/* Interactive Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group p-6 rounded-2xl bg-gradient-to-br from-primary-900/5 to-primary-900/10 hover:from-primary-900/10 hover:to-primary-900/20 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-primary-900 font-semibold">{messages.landing.features.verifiedProjects.title}</span>
                  </div>
                  <p className="text-primary-900/70 text-sm">{messages.landing.features.verifiedProjects.description}</p>
                </div>
                
                <div className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/5 to-primary-500/10 hover:from-primary-500/10 hover:to-primary-500/20 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <span className="text-primary-900 font-semibold">{messages.landing.features.measurableImpact.title}</span>
                  </div>
                  <p className="text-primary-900/70 text-sm">{messages.landing.features.measurableImpact.description}</p>
                </div>
                
                <div className="group p-6 rounded-2xl bg-gradient-to-br from-primary-500/5 to-primary-500/10 hover:from-primary-500/10 hover:to-primary-500/20 transition-all duration-300 cursor-pointer">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-primary-900 font-semibold">{messages.landing.features.sustainableReturn.title}</span>
                  </div>
                  <p className="text-primary-900/70 text-sm">{messages.landing.features.sustainableReturn.description}</p>
                </div>
              </div>
            </Card>

            {/* Trust Signals Section - Testimonials & Partners */}
            <div className={`mb-20 transition-all duration-1000 delay-650 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              {/* Section Header */}
              <div className="text-center mb-16">
                <h2 className={`${designSystem.heading.h1} mb-4`}>
                  Confie em Quem Já Transformou Vidas
                </h2>
                <p className={`${designSystem.heading.subtitle} max-w-3xl mx-auto`}>
                  Empresas e organizações que já fazem parte da nossa comunidade de impacto
                </p>
              </div>

              {/* Testimonials */}
              <div className="mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Testimonial 1 - Beneficiary Company */}
                  <Card className="relative p-8 transition-all duration-300 bg-gradient-to-br from-primary-50 to-white">
                    <div className="absolute top-4 right-4">
                      <svg className="w-8 h-8 text-primary-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-success-500 rounded-full flex items-center justify-center text-white font-bold">
                        IG
                      </div>
                      <div>
                        <h4 className={`${designSystem.heading.h5} text-primary-900`}>Instituto Guaraná</h4>
                        <p className={`${designSystem.heading.caption} text-primary-700`}>ONG - Educação Ambiental</p>
                      </div>
                    </div>
                    <blockquote className="text-primary-900/80 leading-relaxed mb-4">
                      "Com a plataforma É Divino, conseguimos R$ 45.000 para nosso projeto de preservação da Mata Atlântica. A transparência e o acompanhamento dos resultados aumentaram nossa credibilidade."
                    </blockquote>
                    <div className="flex items-center gap-2 text-warning-600">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </Card>

                  {/* Testimonial 2 - Investor */}
                  <Card className="relative p-8 transition-all duration-300 bg-gradient-to-br from-accent-50 to-white">
                    <div className="absolute top-4 right-4">
                      <svg className="w-8 h-8 text-accent-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold">
                        FS
                      </div>
                      <div>
                        <h4 className={`${designSystem.heading.h5} text-primary-900`}>Fundação Solidária</h4>
                        <p className={`${designSystem.heading.caption} text-primary-700`}>Empresa Investidora</p>
                      </div>
                    </div>
                    <blockquote className="text-primary-900/80 leading-relaxed mb-4">
                      "A curadoria de projetos da É Divino nos dá segurança para investir. Em 6 meses, já apoiamos 8 projetos com resultados mensuráveis e impacto real na comunidade."
                    </blockquote>
                    <div className="flex items-center gap-2 text-warning-600">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </Card>

                  {/* Testimonial 3 - Beneficiary Company */}
                  <Card className="relative p-8 transition-all duration-300 bg-gradient-to-br from-success-50 to-white md:col-span-2 lg:col-span-1">
                    <div className="absolute top-4 right-4">
                      <svg className="w-8 h-8 text-success-300" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                        CC
                      </div>
                      <div>
                        <h4 className={`${designSystem.heading.h5} text-primary-900`}>Casa da Criança</h4>
                        <p className={`${designSystem.heading.caption} text-primary-700`}>Associação - Assistência Social</p>
                      </div>
                    </div>
                    <blockquote className="text-primary-900/80 leading-relaxed mb-4">
                      "Através da plataforma, alcançamos 300 crianças em vulnerabilidade social. O processo foi transparente e os investidores acompanham nosso progresso em tempo real."
                    </blockquote>
                    <div className="flex items-center gap-2 text-warning-600">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>

              {/* Partners & Trust Badges */}
              <Card className="p-8 bg-gradient-to-r from-primary-25 to-accent-25 border border-primary-100">
                <div className="text-center mb-8">
                  <h3 className={`${designSystem.heading.h2} mb-2`}>
                    Nossos Parceiros e Certificações
                  </h3>
                  <p className={`${designSystem.heading.body} text-primary-900/70`}>
                    Trabalhamos com organizações confiáveis para garantir a melhor experiência
                  </p>
                </div>

                {/* Partners Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center mb-8">
                  {/* Partner placeholders with icons instead of logos */}
                  <div className="flex flex-col items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5-7V5a2 2 0 00-2-2H6a2 2 0 00-2 2v2M7 13l3 3 7-7" />
                      </svg>
                    </div>
                    <span className={`${designSystem.heading.caption} font-medium text-primary-700`}>ABONG</span>
                    <span className={`${designSystem.heading.small} text-primary-600`}>Associação Brasileira de ONGs</span>
                  </div>

                  <div className="flex flex-col items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <span className={`${designSystem.heading.caption} font-medium text-primary-700`}>SSL Certificado</span>
                    <span className={`${designSystem.heading.small} text-primary-600`}>Segurança Garantida</span>
                  </div>

                  <div className="flex flex-col items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <span className={`${designSystem.heading.caption} font-medium text-primary-700`}>GIFE</span>
                    <span className={`${designSystem.heading.small} text-primary-600`}>Grupo de Institutos e Fundações</span>
                  </div>

                  <div className="flex flex-col items-center group cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <span className={`${designSystem.heading.caption} font-medium text-primary-700`}>Fundação Abrinq</span>
                    <span className={`${designSystem.heading.small} text-primary-600`}>Parceiro Oficial</span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="border-t border-primary-200 pt-6">
                  <div className="flex flex-wrap justify-center items-center gap-6">
                    <div className="flex items-center gap-2 text-primary-700">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className={`${designSystem.heading.caption} font-medium`}>Dados Protegidos LGPD</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary-700">
                      <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className={`${designSystem.heading.caption} font-medium`}>Auditoria Externa</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary-700">
                      <svg className="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z" clipRule="evenodd" />
                      </svg>
                      <span className={`${designSystem.heading.caption} font-medium`}>ISO 27001 Compliance</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>


          </div>
        </div>
      </div>

      {/* SDG Guide Modal */}
      <SDGGuideModal
        isOpen={isSDGGuideModalOpen}
        onClose={() => setIsSDGGuideModalOpen(false)}
      />
    </Layout>
  );
}; 