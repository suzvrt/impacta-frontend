import { useState } from 'react';
import { Navbar, Footer } from '../components/layout';

export const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Márcio Godoy",
      role: "Especialista em Estratégia de Negócios",
      bio: 'São mais de 43 anos no mercado de capitais, mercado de balcão, fusões e aquisições, bolsa de mercadorias e operações estruturadas. \n Iniciou sua carreira no Banco Auxiliar, passou pelos escritórios de advocacia Ferreira Mendes Associados e Figueiredo Ferraz. No mercado de Balcão, atuou na M.Agresta I.T.V.M e Camargo D.T.V.M como Agente Autônomo de Investimentos. Foi consultor FGV/EAESP/GV Consult. Fundou em 1997 a IN-PRÓ CORPORATE, empresa de consultoria empresarial, e em 2001 agregou o CRECI 9568. Hoje, possui uma plataforma de inteligência negocial que atua nas áreas de Seguros, Financiamentos, Empréstimos, Câmbio, Consórcios, Incentivos Fiscais, Previdência Privada, BTS e Sale Lease back, Fusões e Aquisições, Universidade Corporativa, avaliação de ativos e Operações Estruturadas, com mais de 50 Bancos e mais de 20 Seguradoras parceiras, oferecendo os melhores produtos e serviços. Com foco em reduzir custos e vender mais, é autor do livro Eu quero ser o seu Personal Banker, publicado em 2024.',
      image: "https://inteligencianegocial.com.br/wp-content/themes/inn-negocial/images/equipe/Godoy.png",
      imagePosition: "left"
    },
    {
      id: 2,
      name: "Sandro Stoeterau",
      role: "Especialista em Avaliação Patrimonial e Perícias Técnicas",
      bio: 'Está à frente da Confiança Avaliações, empresa fundada em 2012 e especializada em avaliações patrimoniais de imóveis urbanos, rurais, industriais e comerciais. A empresa já realizou mais de 6.200 pareceres técnicos e atua em parceria com uma ampla rede de engenheiros especializados em todo o Brasil. A Confiança Avaliações é referência em laudos para fins como garantias bancárias, partilhas, recuperação judicial, reavaliações contábeis e contestação de tributos como IPTU e ITCMD. A empresa é também credenciada pela SEFAZ/SC e desenvolveu uma plataforma digital própria para facilitar o acompanhamento das avaliações.',
      image: "https://inteligencianegocial.com.br/wp-content/themes/inn-negocial/images/equipe/Sandro.png",
      imagePosition: "right"
    }/* ,
    {
      id: 3,
      name: "Ana Costa",
      role: "Diretora de Impacto Social",
      bio: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      imagePosition: "left"
    },
    {
      id: 4,
      name: "Carlos Oliveira",
      role: "Diretor de Operações",
      bio: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      imagePosition: "right"
    } */
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased flex flex-col">
      {/* Header */}
      <Navbar />
      
      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
                Quem Somos
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                Somos uma plataforma dedicada a conectar investidores sociais com projetos de impacto
                que transformam vidas e comunidades. Nossa missão é democratizar o acesso ao investimento
                de impacto, criando um ecossistema sustentável onde cada real investido gera transformação real.
              </p>
            </div>
          </div>
        </section>

        {/* Company Mission Section */}
        <section className="bg-gray-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-6">
              Nossa Missão
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Conectar investidores comprometidos com o impacto social a projetos que realmente fazem a diferença.
              Acreditamos que cada investimento deve gerar não apenas retorno financeiro, mas transformação social
              mensurável e sustentável para as comunidades que mais precisam.
            </p>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4">
                Nossa Equipe
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Conheça as pessoas que tornam nossa missão possível
              </p>
            </div>

            {/* Mobile Layout - mantém o layout atual */}
            <div className="lg:hidden space-y-12">
              {teamMembers.map((member, index) => (
                <div key={member.id} className={`text-center ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} p-8 rounded-lg`}>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 object-cover rounded-full shadow-lg mx-auto mb-6"
                  />
                  <h3 className="text-xl font-bold text-navy mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop Layout - cards expansíveis */}
            <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamMembers.map((member) => {
                const [isExpanded, setIsExpanded] = useState(false);

                return (
                  <div
                    key={member.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                    onClick={() => setIsExpanded(!isExpanded)}
                  >
                    <div className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-16 h-16 object-cover rounded-full shadow-md"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-navy">
                            {member.name}
                          </h3>
                          <p className="text-sm text-gray-500 font-medium">
                            {member.role}
                          </p>
                        </div>
                        <div className={`transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      {/* Bio expandida */}
                      <div className={`transition-all duration-300 overflow-hidden ${
                        isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <p className="text-gray-600 leading-relaxed pt-4 border-t border-gray-100">
                          {member.bio}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

