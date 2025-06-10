export interface SDGDetail {
  number: number;
  title: string;
  description: string;
  fullDescription: string;
  targets: string[];
  keyIndicators: string[];
  relevantSectors: string[];
  brazilianContext: string;
  globalProgress: string;
  challenges: string[];
  opportunities: string[];
  relatedSDGs: number[];
}

export const SDG_DETAILED_INFO: Record<number, SDGDetail> = {
  1: {
    number: 1,
    title: 'Erradicação da Pobreza',
    description: 'Acabar com a pobreza em todas as suas formas, em todos os lugares.',
    fullDescription: 'O primeiro Objetivo de Desenvolvimento Sustentável visa erradicar a pobreza extrema, reduzir a pobreza multidimensional e construir a resiliência dos mais vulneráveis. A pobreza vai além da falta de renda - inclui falta de acesso a serviços básicos, educação, saúde e oportunidades.',
    targets: [
      'Até 2030, erradicar a pobreza extrema para todas as pessoas (menos de US$ 2,15 por dia)',
      'Reduzir pelo menos à metade a proporção de pessoas que vivem na pobreza',
      'Implementar sistemas de proteção social adequados',
      'Garantir direitos iguais aos recursos econômicos e serviços básicos',
      'Construir resiliência dos pobres e reduzir vulnerabilidades'
    ],
    keyIndicators: [
      'Proporção da população abaixo da linha de pobreza internacional',
      'Proporção da população coberta por sistemas de proteção social',
      'Proporção da população com acesso a serviços básicos'
    ],
    relevantSectors: ['Habitação Social', 'Assistência Social', 'Geração de Renda', 'Microcrédito', 'Segurança Alimentar'],
    brazilianContext: 'O Brasil tem 62,9 milhões de pessoas em situação de pobreza e 17,9 milhões em extrema pobreza. Programas como Bolsa Família e Auxílio Brasil são fundamentais para o combate à pobreza no país.',
    globalProgress: 'A pobreza extrema global caiu de 36% em 1990 para 8,6% em 2018, mas a pandemia reverteu anos de progresso.',
    challenges: [
      'Desigualdade de renda crescente',
      'Impactos das mudanças climáticas nos mais vulneráveis',
      'Falta de acesso a serviços financeiros',
      'Trabalho informal e precarização'
    ],
    opportunities: [
      'Tecnologias digitais para inclusão financeira',
      'Programas de transferência de renda',
      'Economia solidária e cooperativismo',
      'Investimento em infraestrutura social'
    ],
    relatedSDGs: [2, 3, 4, 5, 6, 8, 10, 11, 16]
  },
  
  2: {
    number: 2,
    title: 'Fome Zero e Agricultura Sustentável',
    description: 'Acabar com a fome, alcançar a segurança alimentar e melhoria da nutrição e promover a agricultura sustentável.',
    fullDescription: 'Este objetivo busca acabar com a fome e garantir acesso de todas as pessoas a alimentos seguros, nutritivos e suficientes. Também visa acabar com todas as formas de desnutrição e promover sistemas alimentares sustentáveis.',
    targets: [
      'Acabar com a fome e garantir acesso a alimentos seguros e nutritivos',
      'Acabar com todas as formas de desnutrição',
      'Dobrar a produtividade agrícola e renda dos pequenos produtores',
      'Garantir sistemas sustentáveis de produção de alimentos',
      'Manter a diversidade genética de cultivos e animais domésticos'
    ],
    keyIndicators: [
      'Prevalência de desnutrição',
      'Prevalência de insegurança alimentar',
      'Volume de produção por unidade de trabalho agrícola'
    ],
    relevantSectors: ['Agricultura Familiar', 'Segurança Alimentar', 'Agroecologia', 'Distribução de Alimentos', 'Nutrição'],
    brazilianContext: 'O Brasil é um dos maiores produtores de alimentos do mundo, mas ainda enfrenta desafios de segurança alimentar, com 33,1 milhões de pessoas passando fome.',
    globalProgress: 'A fome mundial vem aumentando desde 2014, afetando 828 milhões de pessoas em 2021.',
    challenges: [
      'Mudanças climáticas afetando a produção',
      'Concentração de terras e recursos',
      'Desperdício de alimentos',
      'Sistemas alimentares insustentáveis'
    ],
    opportunities: [
      'Agricultura de precisão e biotecnologia',
      'Fortalecimento da agricultura familiar',
      'Redução do desperdício alimentar',
      'Sistemas agroecológicos'
    ],
    relatedSDGs: [1, 3, 6, 12, 13, 14, 15]
  },

  3: {
    number: 3,
    title: 'Saúde e Bem-Estar',
    description: 'Assegurar uma vida saudável e promover o bem-estar para todos, em todas as idades.',
    fullDescription: 'Este objetivo visa garantir vidas saudáveis e promover o bem-estar para todos, reduzindo mortalidade infantil e materna, combatendo doenças transmissíveis e não transmissíveis, e fortalecendo sistemas de saúde.',
    targets: [
      'Reduzir a mortalidade materna para menos de 70 mortes por 100.000 nascidos vivos',
      'Acabar com mortes evitáveis de recém-nascidos e crianças',
      'Acabar com epidemias de AIDS, tuberculose, malária e doenças tropicais',
      'Reduzir mortalidade por doenças não transmissíveis',
      'Alcançar cobertura universal de saúde'
    ],
    keyIndicators: [
      'Taxa de mortalidade materna',
      'Taxa de mortalidade neonatal',
      'Cobertura de serviços essenciais de saúde'
    ],
    relevantSectors: ['Sistema de Saúde', 'Medicina Preventiva', 'Saúde Mental', 'Telemedicina', 'Saneamento Básico'],
    brazilianContext: 'O SUS atende 75% da população brasileira. Desafios incluem desigualdades regionais no acesso e qualidade dos serviços de saúde.',
    globalProgress: 'Progressos significativos na redução da mortalidade infantil e materna, mas a pandemia impactou muitos avanços.',
    challenges: [
      'Envelhecimento populacional',
      'Doenças crônicas não transmissíveis',
      'Desigualdades no acesso à saúde',
      'Resistência antimicrobiana'
    ],
    opportunities: [
      'Telemedicina e saúde digital',
      'Medicina preventiva e personalizada',
      'Fortalecimento da atenção primária',
      'Inovação em tratamentos e diagnósticos'
    ],
    relatedSDGs: [1, 2, 4, 5, 6, 10, 11, 16]
  },

  4: {
    number: 4,
    title: 'Educação de Qualidade',
    description: 'Assegurar a educação inclusiva, equitativa e de qualidade, e promover oportunidades de aprendizagem ao longo da vida para todos.',
    fullDescription: 'Este objetivo busca garantir educação inclusiva, equitativa e de qualidade para todos, desde a educação infantil até o ensino superior, promovendo oportunidades de aprendizagem ao longo da vida.',
    targets: [
      'Educação primária e secundária gratuita, equitativa e de qualidade',
      'Acesso a desenvolvimento infantil de qualidade',
      'Acesso igualitário ao ensino técnico, profissional e superior',
      'Aumentar o número de pessoas com habilidades relevantes para emprego',
      'Eliminar disparidades de gênero na educação'
    ],
    keyIndicators: [
      'Taxa de conclusão do ensino primário e secundário',
      'Taxa de alfabetização de jovens e adultos',
      'Participação em programas de aprendizagem'
    ],
    relevantSectors: ['Educação Básica', 'Ensino Superior', 'Educação Profissional', 'Educação Digital', 'Alfabetização'],
    brazilianContext: 'O Brasil universalizou o acesso ao ensino fundamental, mas enfrenta desafios na qualidade e no ensino médio, com alta taxa de abandono escolar.',
    globalProgress: 'Progressos na matrícula escolar, mas 244 milhões de crianças e jovens ainda estão fora da escola.',
    challenges: [
      'Desigualdades socioeconômicas no acesso',
      'Qualidade da educação',
      'Evasão escolar',
      'Inadequação das habilidades ao mercado de trabalho'
    ],
    opportunities: [
      'Educação digital e tecnologias educacionais',
      'Ensino técnico e profissionalizante',
      'Educação ao longo da vida',
      'Metodologias ativas de aprendizagem'
    ],
    relatedSDGs: [1, 3, 5, 8, 10, 16]
  },

  5: {
    number: 5,
    title: 'Igualdade de Gênero',
    description: 'Alcançar a igualdade de gênero e empoderar todas as mulheres e meninas.',
    fullDescription: 'Este objetivo visa acabar com todas as formas de discriminação contra mulheres e meninas, eliminar a violência de gênero e garantir participação plena e igualitária na vida política, econômica e pública.',
    targets: [
      'Acabar com discriminação contra mulheres e meninas',
      'Eliminar todas as formas de violência contra mulheres e meninas',
      'Eliminar práticas nocivas como casamento infantil',
      'Reconhecer e valorizar o trabalho de cuidado não remunerado',
      'Garantir participação plena na liderança política e econômica'
    ],
    keyIndicators: [
      'Proporção de mulheres que sofreram violência física ou sexual',
      'Proporção de mulheres em cargos de liderança',
      'Proporção de mulheres com acesso a serviços de saúde reprodutiva'
    ],
    relevantSectors: ['Direitos da Mulher', 'Combate à Violência', 'Liderança Feminina', 'Saúde Reprodutiva', 'Empreendedorismo Feminino'],
    brazilianContext: 'Mulheres representam 52% da população brasileira, mas enfrentam disparidades salariais e sub-representação em cargos de liderança. A violência doméstica é um problema grave.',
    globalProgress: 'Progressos na educação de meninas e participação política, mas desigualdades persistem no mercado de trabalho e na violência de gênero.',
    challenges: [
      'Violência de gênero',
      'Disparidades salariais',
      'Sub-representação política',
      'Trabalho de cuidado não reconhecido'
    ],
    opportunities: [
      'Empreendedorismo feminino',
      'Liderança feminina em tecnologia',
      'Políticas de conciliação trabalho-família',
      'Educação sobre direitos das mulheres'
    ],
    relatedSDGs: [1, 3, 4, 8, 10, 11, 16]
  },

  6: {
    number: 6,
    title: 'Água Potável e Saneamento',
    description: 'Garantir disponibilidade e manejo sustentável da água e saneamento para todos.',
    fullDescription: 'Este objetivo visa garantir acesso universal à água potável, saneamento adequado e higiene, melhorar a qualidade da água e aumentar a eficiência no uso da água em todos os setores.',
    targets: [
      'Acesso universal e equitativo à água potável segura',
      'Acesso a saneamento e higiene adequados',
      'Melhorar a qualidade da água reduzindo poluição',
      'Aumentar substancialmente a eficiência no uso da água',
      'Implementar gestão integrada dos recursos hídricos'
    ],
    keyIndicators: [
      'Proporção da população com acesso a água potável',
      'Proporção da população com acesso a saneamento',
      'Proporção de águas residuais tratadas'
    ],
    relevantSectors: ['Saneamento Básico', 'Gestão de Recursos Hídricos', 'Tratamento de Água', 'Conservação da Água', 'Tecnologias Sanitárias'],
    brazilianContext: 'No Brasil, 16% da população não tem acesso à água tratada e 46% não tem acesso à coleta de esgoto. O marco legal do saneamento visa universalizar até 2033.',
    globalProgress: '2 bilhões de pessoas ainda não têm acesso a água potável em casa e 3,6 bilhões não têm saneamento adequado.',
    challenges: [
      'Escassez hídrica crescente',
      'Poluição de recursos hídricos',
      'Falta de infraestrutura sanitária',
      'Mudanças climáticas afetando disponibilidade'
    ],
    opportunities: [
      'Tecnologias de tratamento inovadoras',
      'Reuso de água',
      'Saneamento descentralizado',
      'Gestão inteligente de recursos hídricos'
    ],
    relatedSDGs: [1, 3, 11, 12, 14, 15]
  },

  7: {
    number: 7,
    title: 'Energia Limpa e Acessível',
    description: 'Garantir acesso à energia barata, confiável, sustentável e renovável para todos.',
    fullDescription: 'Este objetivo visa garantir acesso universal a serviços de energia confiáveis, sustentáveis e modernos, aumentar a participação de energias renováveis na matriz energética e melhorar a eficiência energética.',
    targets: [
      'Garantir acesso universal a serviços de energia confiáveis e modernos',
      'Aumentar substancialmente a participação de energias renováveis',
      'Dobrar a taxa global de melhoria da eficiência energética',
      'Reforçar a cooperação internacional em tecnologias de energia limpa',
      'Expandir infraestrutura e atualizar tecnologias para energia sustentável'
    ],
    keyIndicators: [
      'Proporção da população com acesso à eletricidade',
      'Proporção da população com acesso a combustíveis limpos',
      'Participação de energias renováveis na matriz energética'
    ],
    relevantSectors: ['Energia Renovável', 'Eficiência Energética', 'Eletrificação Rural', 'Tecnologias Limpas', 'Armazenamento de Energia'],
    brazilianContext: 'O Brasil tem uma das matrizes energéticas mais limpas do mundo, com 83% de energia renovável na eletricidade. Desafios incluem dependência de hidrelétricas e acesso em áreas remotas.',
    globalProgress: '759 milhões de pessoas ainda não têm acesso à eletricidade e 2,6 bilhões não têm acesso a combustíveis limpos para cozinhar.',
    challenges: [
      'Acesso em áreas rurais remotas',
      'Intermitência de fontes renováveis',
      'Necessidade de armazenamento',
      'Transição energética justa'
    ],
    opportunities: [
      'Energia solar distribuída',
      'Hidrogênio verde',
      'Redes inteligentes',
      'Eficiência energética em edificações'
    ],
    relatedSDGs: [1, 3, 8, 9, 11, 12, 13]
  },

  8: {
    number: 8,
    title: 'Trabalho Decente e Crescimento Econômico',
    description: 'Promover o crescimento econômico sustentado, inclusivo e sustentável, emprego pleno e produtivo e trabalho decente para todos.',
    fullDescription: 'Este objetivo visa promover crescimento econômico sustentável e inclusivo, criar emprego pleno e produtivo, e garantir trabalho decente para todos, incluindo jovens e pessoas com deficiência.',
    targets: [
      'Sustentar crescimento econômico per capita',
      'Alcançar níveis mais elevados de produtividade econômica',
      'Promover políticas orientadas para o desenvolvimento',
      'Melhorar progressivamente a eficiência dos recursos globais',
      'Alcançar emprego pleno e produtivo e trabalho decente'
    ],
    keyIndicators: [
      'Taxa de crescimento anual do PIB per capita',
      'Taxa de desemprego',
      'Proporção de jovens fora da educação, emprego ou treinamento'
    ],
    relevantSectors: ['Geração de Emprego', 'Empreendedorismo', 'Economia Criativa', 'Formação Profissional', 'Economia Digital'],
    brazilianContext: 'O Brasil enfrenta altos índices de desemprego (especialmente jovem), informalidade e baixa produtividade. A economia digital e o empreendedorismo são oportunidades importantes.',
    globalProgress: 'O crescimento econômico desacelerou globalmente, e a pandemia aumentou o desemprego e a pobreza.',
    challenges: [
      'Desemprego juvenil',
      'Trabalho informal',
      'Baixa produtividade',
      'Automatização ameaçando empregos'
    ],
    opportunities: [
      'Economia digital',
      'Empreendedorismo e inovação',
      'Economia verde',
      'Qualificação profissional'
    ],
    relatedSDGs: [1, 4, 5, 9, 10, 12, 17]
  },

  9: {
    number: 9,
    title: 'Indústria, Inovação e Infraestrutura',
    description: 'Construir infraestruturas resilientes, promover a industrialização inclusiva e sustentável e fomentar a inovação.',
    fullDescription: 'Este objetivo visa desenvolver infraestrutura de qualidade, confiável, sustentável e resiliente, promover industrialização inclusiva e sustentável e fomentar a inovação e pesquisa.',
    targets: [
      'Desenvolver infraestrutura confiável, sustentável e resiliente',
      'Promover industrialização inclusiva e sustentável',
      'Aumentar o acesso de pequenas empresas a serviços financeiros',
      'Modernizar infraestruturas e reabilitar indústrias',
      'Fortalecer a pesquisa científica e capacidades tecnológicas'
    ],
    keyIndicators: [
      'Proporção da população rural com acesso a estradas',
      'Valor adicionado da manufatura per capita',
      'Proporção de pequenas indústrias no valor adicionado total'
    ],
    relevantSectors: ['Infraestrutura', 'Inovação Tecnológica', 'Pesquisa e Desenvolvimento', 'Indústria 4.0', 'Conectividade Digital'],
    brazilianContext: 'O Brasil tem déficit em infraestrutura (transporte, telecomunicações, energia) e baixo investimento em P&D (1,26% do PIB). O país busca modernizar sua indústria.',
    globalProgress: 'Investimentos em infraestrutura ainda são insuficientes, especialmente em países em desenvolvimento.',
    challenges: [
      'Déficit de infraestrutura',
      'Baixo investimento em P&D',
      'Desigualdade digital',
      'Necessidade de modernização industrial'
    ],
    opportunities: [
      'Infraestrutura digital',
      'Indústria 4.0',
      'Startups e ecossistema de inovação',
      'Infraestrutura verde'
    ],
    relatedSDGs: [6, 7, 8, 11, 12, 13, 17]
  },

  10: {
    number: 10,
    title: 'Redução das Desigualdades',
    description: 'Reduzir a desigualdade dentro dos países e entre eles.',
    fullDescription: 'Este objetivo visa reduzir desigualdades de renda, garantir igualdade de oportunidades, promover inclusão social, política e econômica, e reduzir desigualdades entre países.',
    targets: [
      'Alcançar e sustentar crescimento de renda dos 40% mais pobres',
      'Empoderar e promover inclusão social, econômica e política',
      'Garantir igualdade de oportunidades e reduzir desigualdades',
      'Adotar políticas fiscais, salariais e de proteção social',
      'Facilitar migração e mobilidade ordenada, segura e responsável'
    ],
    keyIndicators: [
      'Taxa de crescimento dos gastos per capita dos 40% mais pobres',
      'Proporção de pessoas que se sentem discriminadas',
      'Coeficiente de Gini de desigualdade de renda'
    ],
    relevantSectors: ['Justiça Social', 'Inclusão Digital', 'Direitos Humanos', 'Políticas Públicas', 'Acesso a Oportunidades'],
    brazilianContext: 'O Brasil é um dos países mais desiguais do mundo. A pandemia agravou as desigualdades sociais, raciais e regionais existentes.',
    globalProgress: 'As desigualdades continuam crescendo dentro dos países, apesar da redução entre países.',
    challenges: [
      'Concentração extrema de renda',
      'Discriminação e preconceito',
      'Acesso desigual a oportunidades',
      'Segregação socioespacial'
    ],
    opportunities: [
      'Políticas de transferência de renda',
      'Inclusão digital',
      'Ações afirmativas',
      'Economia solidária'
    ],
    relatedSDGs: [1, 4, 5, 8, 11, 16]
  },

  11: {
    number: 11,
    title: 'Cidades e Comunidades Sustentáveis',
    description: 'Tornar as cidades e os assentamentos humanos inclusivos, seguros, resilientes e sustentáveis.',
    fullDescription: 'Este objetivo visa garantir acesso a habitação segura e acessível, sistemas de transporte sustentáveis, planejamento urbano inclusivo e proteção do patrimônio cultural e natural.',
    targets: [
      'Garantir acesso a habitação segura, adequada e acessível',
      'Proporcionar acesso a sistemas de transporte seguros e sustentáveis',
      'Aumentar a urbanização inclusiva e sustentável',
      'Proteger patrimônio cultural e natural do mundo',
      'Reduzir impacto ambiental negativo das cidades'
    ],
    keyIndicators: [
      'Proporção da população urbana vivendo em favelas',
      'Proporção da população com acesso a transporte público',
      'Razão de uso de solo por consumo de solo'
    ],
    relevantSectors: ['Habitação Social', 'Transporte Sustentável', 'Planejamento Urbano', 'Gestão de Resíduos', 'Espaços Públicos'],
    brazilianContext: 'Com 87% da população vivendo em cidades, o Brasil enfrenta desafios urbanos como déficit habitacional, mobilidade urbana e crescimento desordenado.',
    globalProgress: 'Mais de metade da população mundial vive em cidades, proporção que deve chegar a 68% até 2050.',
    challenges: [
      'Crescimento urbano desordenado',
      'Déficit habitacional',
      'Problemas de mobilidade urbana',
      'Poluição e degradação ambiental'
    ],
    opportunities: [
      'Cidades inteligentes',
      'Mobilidade elétrica e sustentável',
      'Habitação sustentável',
      'Economia circular urbana'
    ],
    relatedSDGs: [1, 3, 6, 7, 9, 12, 13, 15]
  },

  12: {
    number: 12,
    title: 'Consumo e Produção Responsáveis',
    description: 'Assegurar padrões de produção e de consumo sustentáveis.',
    fullDescription: 'Este objetivo visa promover eficiência no uso de recursos naturais, reduzir desperdício de alimentos, gestão adequada de resíduos e produtos químicos, e incentivar práticas sustentáveis.',
    targets: [
      'Implementar programas de consumo e produção sustentáveis',
      'Alcançar gestão sustentável e uso eficiente dos recursos naturais',
      'Reduzir pela metade o desperdício de alimentos per capita',
      'Alcançar manejo ambientalmente correto de produtos químicos',
      'Reduzir substancialmente a geração de resíduos'
    ],
    keyIndicators: [
      'Pegada material per capita',
      'Índice de perda e desperdício de alimentos',
      'Taxa de reciclagem nacional'
    ],
    relevantSectors: ['Economia Circular', 'Gestão de Resíduos', 'Produção Limpa', 'Consumo Consciente', 'Logística Reversa'],
    brazilianContext: 'O Brasil gera 82,5 milhões de toneladas de resíduos por ano. Apenas 4% dos resíduos são reciclados. O país tem potencial para liderar a economia circular.',
    globalProgress: 'O consumo global de recursos naturais triplicou desde 1970 e deve dobrar até 2050.',
    challenges: [
      'Cultura do consumo excessivo',
      'Baixas taxas de reciclagem',
      'Desperdício de alimentos',
      'Obsolescência programada'
    ],
    opportunities: [
      'Economia circular',
      'Consumo colaborativo',
      'Tecnologias de reciclagem',
      'Educação para o consumo consciente'
    ],
    relatedSDGs: [6, 7, 8, 9, 11, 13, 14, 15]
  },

  13: {
    number: 13,
    title: 'Ação Contra a Mudança Global do Clima',
    description: 'Tomar medidas urgentes para combater a mudança do clima e seus impactos.',
    fullDescription: 'Este objetivo visa fortalecer a resiliência e capacidade de adaptação às mudanças climáticas, integrar medidas de mudança do clima nas políticas e melhorar educação e conscientização.',
    targets: [
      'Fortalecer resiliência e capacidade de adaptação',
      'Integrar medidas de mudança do clima nas políticas nacionais',
      'Melhorar educação e conscientização sobre mudança do clima',
      'Implementar compromisso de mobilizar US$ 100 bilhões para países em desenvolvimento',
      'Promover mecanismos para gestão eficaz de mudanças climáticas'
    ],
    keyIndicators: [
      'Número de mortes e pessoas afetadas por desastres',
      'Número de países com estratégias de redução de risco',
      'Mobilização de fundos climáticos'
    ],
    relevantSectors: ['Energias Renováveis', 'Adaptação Climática', 'Mitigação de Emissões', 'Resiliência Urbana', 'Agricultura Sustentável'],
    brazilianContext: 'O Brasil é o 7º maior emissor de gases de efeito estufa. O desmatamento da Amazônia é a principal fonte de emissões. O país tem grande potencial para energias renováveis.',
    globalProgress: 'As emissões continuam crescendo apesar dos compromissos internacionais. Impactos climáticos se intensificam globalmente.',
    challenges: [
      'Aumento das emissões globais',
      'Eventos climáticos extremos',
      'Desmatamento e perda de biodiversidade',
      'Necessidade de financiamento climático'
    ],
    opportunities: [
      'Transição energética',
      'Economia de baixo carbono',
      'Mercado de carbono',
      'Tecnologias climáticas'
    ],
    relatedSDGs: [1, 2, 6, 7, 11, 12, 14, 15]
  },

  14: {
    number: 14,
    title: 'Vida na Água',
    description: 'Conservação e uso sustentável dos oceanos, dos mares e dos recursos marinhos para o desenvolvimento sustentável.',
    fullDescription: 'Este objetivo visa reduzir poluição marinha, proteger ecossistemas marinhos e costeiros, minimizar acidificação dos oceanos e regular a pesca para restaurar populações de peixes.',
    targets: [
      'Reduzir significativamente poluição marinha',
      'Gerir de forma sustentável e proteger ecossistemas marinhos',
      'Minimizar e enfrentar impactos da acidificação dos oceanos',
      'Regular efetivamente a coleta e acabar com pesca predatória',
      'Conservar pelo menos 10% das zonas costeiras e marinhas'
    ],
    keyIndicators: [
      'Proporção de populações de peixes dentro de níveis sustentáveis',
      'Cobertura de áreas protegidas marinhas',
      'Acidez média do mar'
    ],
    relevantSectors: ['Conservação Marinha', 'Pesca Sustentável', 'Turismo Marinho', 'Aquicultura', 'Gestão Costeira'],
    brazilianContext: 'O Brasil tem 8.500 km de costa e rica biodiversidade marinha. Desafios incluem poluição, sobrepesca e impactos de atividades portuárias e petrolíferas.',
    globalProgress: 'Apenas 7,7% dos oceanos estão protegidos. A pesca excessiva afeta 34,2% dos estoques pesqueiros.',
    challenges: [
      'Poluição por plásticos',
      'Sobrepesca e pesca ilegal',
      'Acidificação dos oceanos',
      'Perda de biodiversidade marinha'
    ],
    opportunities: [
      'Economia azul',
      'Aquicultura sustentável',
      'Tecnologias marinhas',
      'Ecoturismo marinho'
    ],
    relatedSDGs: [1, 2, 3, 6, 12, 13, 15]
  },

  15: {
    number: 15,
    title: 'Vida Terrestre',
    description: 'Proteger, recuperar e promover o uso sustentável dos ecossistemas terrestres, gerir de forma sustentável as florestas, combater a desertificação, deter e reverter a degradação da terra e deter a perda de biodiversidade.',
    fullDescription: 'Este objetivo visa conservar e restaurar ecossistemas terrestres, gerir florestas de forma sustentável, combater desertificação e deter perda de biodiversidade.',
    targets: [
      'Conservar, restaurar e usar sustentavelmente ecossistemas terrestres',
      'Promover gestão sustentável de florestas e combater desertificação',
      'Combater desertificação, restaurar terra degradada',
      'Conservar ecossistemas de montanha',
      'Reduzir degradação de habitat natural e perda de biodiversidade'
    ],
    keyIndicators: [
      'Proporção de áreas florestais',
      'Proporção de sítios importantes para biodiversidade protegidos',
      'Índice da Lista Vermelha de espécies ameaçadas'
    ],
    relevantSectors: ['Conservação Florestal', 'Biodiversidade', 'Restauração Ecológica', 'Manejo Sustentável', 'Ecoturismo'],
    brazilianContext: 'O Brasil abriga 60% da Amazônia e é o país com maior biodiversidade do mundo. Desafios incluem desmatamento, queimadas e tráfico de animais silvestres.',
    globalProgress: 'Perda florestal continua, com 10 milhões de hectares perdidos anualmente. 1 milhão de espécies estão ameaçadas de extinção.',
    challenges: [
      'Desmatamento e degradação florestal',
      'Perda de biodiversidade',
      'Tráfico de fauna e flora',
      'Pressão por expansão agropecuária'
    ],
    opportunities: [
      'Pagamento por serviços ambientais',
      'Bioeconomia',
      'Tecnologias de monitoramento',
      'Turismo ecológico'
    ],
    relatedSDGs: [1, 2, 6, 12, 13, 14]
  },

  16: {
    number: 16,
    title: 'Paz, Justiça e Instituições Eficazes',
    description: 'Promover sociedades pacíficas e inclusivas para o desenvolvimento sustentável, proporcionar o acesso à justiça para todos e construir instituições eficazes, responsáveis e inclusivas em todos os níveis.',
    fullDescription: 'Este objetivo visa reduzir violência, combater corrupção, desenvolver instituições eficazes e responsáveis, e garantir tomada de decisão responsiva, inclusiva e representativa.',
    targets: [
      'Reduzir significativamente todas as formas de violência',
      'Acabar com abuso, exploração, tráfico e tortura contra crianças',
      'Promover estado de direito e garantir acesso igualitário à justiça',
      'Reduzir significativamente fluxos financeiros e de armas ilícitas',
      'Reduzir substancialmente corrupção e suborno'
    ],
    keyIndicators: [
      'Número de vítimas de homicídio intencional por 100.000 habitantes',
      'Proporção de pessoas que se sentem seguras',
      'Proporção do orçamento público gasto em serviços essenciais'
    ],
    relevantSectors: ['Segurança Pública', 'Sistema de Justiça', 'Governança', 'Combate à Corrupção', 'Participação Social'],
    brazilianContext: 'O Brasil enfrenta altos índices de violência urbana e insegurança jurídica. Desafios incluem corrupção, ineficiência do sistema de justiça e desigualdade no acesso.',
    globalProgress: 'Conflitos e violência continuam afetando muitas regiões. Corrupção e instituições fracas são obstáculos ao desenvolvimento.',
    challenges: [
      'Violência urbana e criminalidade',
      'Corrupção e impunidade',
      'Acesso desigual à justiça',
      'Instituições ineficientes'
    ],
    opportunities: [
      'Governo digital e transparência',
      'Justiça restaurativa',
      'Participação cidadã',
      'Tecnologias para segurança'
    ],
    relatedSDGs: [1, 3, 4, 5, 10, 11]
  },

  17: {
    number: 17,
    title: 'Parcerias e Meios de Implementação',
    description: 'Fortalecer os meios de implementação e revitalizar a parceria global para o desenvolvimento sustentável.',
    fullDescription: 'Este objetivo visa fortalecer recursos domésticos, melhorar cooperação internacional, promover comércio justo, aumentar cooperação tecnológica e promover parcerias eficazes.',
    targets: [
      'Fortalecer mobilização de recursos internos para melhorar capacidade',
      'Cumprir compromissos de assistência oficial ao desenvolvimento',
      'Mobilizar recursos financeiros adicionais para países em desenvolvimento',
      'Ajudar países em desenvolvimento a alcançar sustentabilidade da dívida',
      'Promover desenvolvimento e transferência de tecnologias ambientalmente corretas'
    ],
    keyIndicators: [
      'Total de receitas do governo como proporção do PIB',
      'Assistência oficial ao desenvolvimento líquida total',
      'Volume de financiamento para países em desenvolvimento'
    ],
    relevantSectors: ['Cooperação Internacional', 'Financiamento do Desenvolvimento', 'Transferência de Tecnologia', 'Parcerias Público-Privadas', 'Comércio Internacional'],
    brazilianContext: 'O Brasil participa de diversos mecanismos de cooperação Sul-Sul e tem potencial para liderar parcerias regionais para o desenvolvimento sustentável.',
    globalProgress: 'Necessidades de financiamento para os ODSs são estimadas em trilhões de dólares. Cooperação internacional precisa ser fortalecida.',
    challenges: [
      'Lacuna de financiamento para os ODSs',
      'Necessidade de transferência tecnológica',
      'Coordenação entre múltiplos atores',
      'Desafios do multilateralismo'
    ],
    opportunities: [
      'Parcerias inovadoras',
      'Financiamento misto',
      'Tecnologias digitais para cooperação',
      'Cooperação Sul-Sul'
    ],
    relatedSDGs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  }
};

export const getSDGDetail = (sdgNumber: number): SDGDetail | null => {
  return SDG_DETAILED_INFO[sdgNumber] || null;
};

export const getAllSDGDetails = (): SDGDetail[] => {
  return Object.values(SDG_DETAILED_INFO);
};

export const getRelatedSDGs = (sdgNumber: number): SDGDetail[] => {
  const sdg = getSDGDetail(sdgNumber);
  if (!sdg) return [];
  
  return sdg.relatedSDGs.map(num => getSDGDetail(num)).filter(Boolean) as SDGDetail[];
}; 