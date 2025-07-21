export const messages = {
  app: {
    name: 'É Divino',
    nameWithHash: '#édivino',
    tagline: 'Investimentos que transformam',
  },
  common: {
    loading: 'Carregando...',
    error: 'Erro',
    tryAgain: 'Tentar novamente',
    back: 'Voltar',
    projects: 'Projetos',
    project: 'Projeto',
    details: 'Detalhes',
    support: 'Apoiar',
    filters: 'Filtros',
    clearFilters: 'Limpar filtros',
    noResults: 'Nenhum projeto encontrado com os filtros selecionados.',
    adjustFilters: 'Ajuste os filtros para ver mais resultados',
    by: 'por',
    more: 'mais',
    of: 'de',
    failedToLoad: 'Falha ao carregar. Por favor, tente novamente.',
    unexpectedDataFormat: 'Formato de dados inesperado recebido.',
    actions: 'Ações',
    explore: 'Explorar',
    comingSoon: 'Em Breve',
  },
  landing: {
    hero: {
      title: 'É Divino',
      subtitle: 'Conectamos sonhos para transformar realidades',
      description: 'É Divino é uma plataforma que une o poder do investimento social com impacto mensurável. Facilitamos o encontro entre investidores e projetos transformadores, criando um ecossistema onde o retorno financeiro caminha junto com o impacto social positivo.',
      exploreProjects: 'Explorar Projetos',
      registerProject: 'Cadastrar Projeto',
      joinCommunity: 'Faça parte da nossa comunidade',
      registerBeneficiary: 'Cadastrar Empresa Beneficiária',
      registerInvestor: 'Cadastrar Empresa Investidora'
    },
    features: {
      verifiedProjects: {
        title: 'Projetos Verificados e Estruturados',
        description: 'Todos os projetos passam por rigoroso processo de verificação e estruturação'
      },
      measurableImpact: {
        title: 'Impacto Mensurável',
        description: 'Acompanhe o impacto dos seus investimentos em tempo real'
      },
      sustainableReturn: {
        title: 'Investimento Sustentável',
        description: 'Investimentos que geram retorno positivo para a sociedade e meio ambiente'
      }
    },
    stats: {
      activeProjects: 'Projetos Ativos',
      invested: 'Investidos',
      livesImpacted: 'Vidas Impactadas'
    }
  },
  projectRegistration: {
    errors: {
      nameRequired: 'Nome do projeto é obrigatório',
      executiveSummaryRequired: 'Resumo executivo é obrigatório',
      executiveSummaryTooLong: 'Resumo executivo deve ter no máximo 500 caracteres',
      impactAreaRequired: 'Área de impacto é obrigatória',
      cityRequired: 'Cidade é obrigatória',
      stateRequired: 'Estado é obrigatório',
      generalObjectiveRequired: 'Objetivo geral é obrigatório',
      specificObjectivesRequired: 'Pelo menos um objetivo específico é obrigatório',
      fullDescriptionRequired: 'Descrição completa é obrigatória',
      methodologyRequired: 'Metodologia é obrigatória',
      targetAudienceRequired: 'Perfil do público-alvo é obrigatório',
      beneficiariesRequired: 'Número de beneficiários é obrigatório',
      startDateRequired: 'Data de início é obrigatória',
      endDateRequired: 'Data de término é obrigatória',
      endDateInvalid: 'Data de término deve ser posterior à data de início',
      successIndicatorsRequired: 'Pelo menos um indicador de sucesso é obrigatório',
      totalAmountRequired: 'Valor solicitado é obrigatório',
      totalAmountInvalid: 'Valor deve ser maior que zero',
      totalAmountTooHigh: 'O valor solicitado não pode ser maior que R$ 10.000.000',
      disbursementMethodRequired: 'Forma de repasse é obrigatória',
      otherFundingDescriptionRequired: 'Descrição das outras fontes é obrigatória',
      documentNameRequired: 'Nome do documento é obrigatório',
      documentTypeRequired: 'Tipo do documento é obrigatório'
    },
    success: {
      draftUpdated: 'Rascunho atualizado com sucesso!',
      draftSaved: 'Rascunho salvo com sucesso!',
      projectSubmitted: 'Projeto submetido com sucesso!',
      projectRegistered: 'Projeto cadastrado com sucesso!'
    },
    validation: {
      correctErrors: 'Por favor, corrija os erros antes de submeter o projeto',
      correctErrorsRegister: 'Por favor, corrija os erros antes de cadastrar o projeto'
    },
    buttons: {
      saveDraft: 'Salvar Rascunho'
    },
    steps: {
      basicInfo: 'Informações Básicas',
      objectives: 'Objetivos',
      targetAudience: 'Público-Alvo',
      budget: 'Orçamento',
      milestones: 'Marcos',
      documents: 'Documentos'
    },
    titles: {
      edit: 'Editar Rascunho do Projeto',
      create: 'Cadastro de Projeto'
    },
    subtitles: {
      edit: 'Continue editando seu projeto salvo como rascunho',
      create: 'Registre seu projeto para buscar investimento de impacto'
    },
    actions: {
      previous: 'Anterior',
      next: 'Próximo',
      register: 'Cadastrar Projeto',
      registering: 'Cadastrando...'
    }
  },
  drafts: {
    title: 'Meus Rascunhos',
    newProject: 'Novo Projeto',
    manage: 'Gerencie seus projetos em andamento e continue de onde parou.',
    tips: {
      title: 'Dicas sobre Rascunhos',
      autoSave: 'Seus rascunhos são salvos automaticamente enquanto você digita',
      editAnytime: 'Você pode voltar para editar um rascunho a qualquer momento',
      submitWhenReady: 'Quando estiver pronto, submeta seu projeto para avaliação',
      noEditAfterSubmit: 'Projetos submetidos não podem mais ser editados como rascunho',
      savedIndefinitely: 'Rascunhos não submetidos permanecem salvos indefinidamente'
    },
    actions: {
      continueEditing: 'Continuar Editando',
              submit: 'Submeter',
              submitting: 'Submetendo...',
      delete: 'Excluir',
              deleting: 'Excluindo...',
      tryAgain: 'Tentar Novamente'
    },
    confirmSubmit: 'Tem certeza que deseja submeter o projeto "{name}" para avaliação? Você não poderá mais editá-lo após a submissão.',
    confirmDelete: 'Tem certeza que deseja excluir o rascunho "{name}"? Esta ação não pode ser desfeita.',
    messages: {
      submitSuccess: 'Projeto submetido com sucesso! Agora ele passará pela avaliação.',
      submitError: 'Erro ao submeter projeto. Tente novamente.',
      deleteError: 'Erro ao excluir rascunho. Tente novamente.',
      loading: 'Carregando rascunhos...',
      noTitle: 'Projeto sem título',
      locationNotDefined: 'Localização não definida',
      updated: 'Atualizado {time}',
      requestedAmount: 'Valor solicitado: R$ {amount}',
      noDrafts: 'Você ainda não tem rascunhos salvos',
      noDraftsDescription: 'Seus rascunhos de projetos aparecerão aqui para que você possa continuar editando mais tarde.',
      continueWorking: 'Continue trabalhando nos seus projetos salvos ou submeta-os para avaliação.'
    },
    timeAgo: {
      now: 'Agora mesmo',
      minutesAgo: '{count} minuto{plural} atrás',
      hoursAgo: '{count} hora{plural} atrás',
      daysAgo: '{count} dia{plural} atrás'
    }
  },
  projectSuccessIndicators: {
    title: 'Indicadores de Sucesso',
    projectNotFound: 'Projeto não encontrado',
    projectIdRequired: 'ID do projeto é obrigatório',
    backToProjects: 'Voltar aos Projetos',
    backToProject: 'Voltar ao Projeto',
    benefits: {
      title: 'Por que definir indicadores de sucesso?',
      trackProgress: 'Acompanhar o progresso em direção aos objetivos',
      demonstrateImpact: 'Demonstrar o impacto social e econômico',
      justifyInvestment: 'Justificar o investimento para stakeholders',
      identifyAdjustments: 'Identificar áreas que precisam de ajustes',
      facilitateCommunication: 'Facilitar a comunicação com investidores'
    },
    smart: {
      title: 'SMART',
      specific: 'Specific - Específico e claro',
      measurable: 'Measurable - Mensurável',
      achievable: 'Achievable - Alcançável',
      relevant: 'Relevant - Relevante',
      timeBound: 'Time-bound - Com prazo definido'
    },
    bestPractices: {
      title: 'Boas Práticas'
    },
    noIndicators: 'Nenhum indicador encontrado'
  },
  forms: {
    placeholders: {
      educationHealthEnvironment: 'Educação, Saúde, Meio Ambiente...',
      northNortheastSoutheast: 'Norte, Nordeste, Sudeste...',
      spRjMg: 'SP, RJ, MG...',
      projectObjective: 'Descreva o objetivo principal do projeto',
      projectDescription: 'Descreva detalhadamente o projeto, suas atividades e como será executado',
      methodology: 'Explique como o projeto será executado, quais métodos e técnicas serão utilizados',
      milestoneName: 'Ex: Primeira Fase de Plantio',
      milestoneDescription: 'Descreva as atividades e objetivos deste marco...',
      milestoneDeliverable: 'Ex: 2.000 mudas plantadas',
      milestoneNotes: 'Observações adicionais sobre este marco...',
      targetAudience: 'Descreva detalhadamente o público que será beneficiado pelo projeto (faixa etária, perfil socioeconômico, localização, características específicas, etc.)',
      beneficiariesNumber: 'Ex: 150',
      duration: 'Ex: 12',
      timelineDescription: 'Descreva as principais fases do projeto e quando cada uma será executada (opcional)',
      documentName: 'Ex: Proposta Técnica Completa',
      documentType: 'Selecione o tipo',
      documentDescription: 'Descreva o conteúdo e propósito deste documento...',
      documentVersion: 'Ex: 1.0',
      totalAmount: 'Ex: 250000.00',
      otherFunding: 'Descreva as outras fontes de financiamento (ex: recursos próprios, parcerias com empresas, governo municipal, etc.)',
      otherFundingAmount: 'Ex: 75000.00',
      disbursementMethod: 'Selecione a forma de repasse',
      disbursementNotes: 'Adicione observações sobre como o repasse deve ser feito, marcos específicos, ou outras considerações (opcional)',
      projectName: 'Ex: Programa de Educação Digital para Jovens',
      executiveSummary: 'Descreva brevemente o projeto, seus objetivos e impacto esperado',
      impactArea: 'Selecione a área de impacto',
      city: 'Ex: São Paulo',
      state: 'UF',
      indicatorName: 'Ex: Taxa de Conclusão do Curso',
      indicatorDescription: 'Descreva como este indicador será medido e sua importância',
      dataSource: 'Ex: Sistema interno, planilhas, pesquisa',
      dataCollection: 'Descreva como os dados serão coletados e verificados',
      approvalComments: 'Adicione comentários sobre a aprovação...',
      rejectionReason: 'Descreva o motivo da rejeição...',
      additionalComments: 'Comentários adicionais...',
      requiredChanges: 'Descreva as alterações necessárias...',
      priorityChangeReason: 'Descreva o motivo da alteração de prioridade...',
      assignmentComments: 'Comentários sobre a atribuição...'
    },
    hints: {
      separateByComma: 'Separe as áreas por vírgula',
      sdgNumbers: 'Digite os números dos ODS separados por vírgula',
      separateRegions: 'Separe as regiões por vírgula',
      separateStates: 'Separe os estados por vírgula',
      separateSectors: 'Separe os setores por vírgula'
    },
    milestones: {
      noMilestones: 'Nenhum marco adicionado ainda'
    },
    sections: {
      projectTimeline: 'Cronograma do Projeto',
      successIndicators: 'Indicadores de Sucesso',
      otherFundingSources: 'Outras Fontes de Financiamento',
      disbursementMethod: 'Forma de Repasse'
    }
  },
  moderation: {
    queue: {
      title: 'Fila de Moderação',
      subtitle: 'Gerencie projetos aguardando aprovação',
      empty: 'Nenhum projeto aguardando moderação',
      emptyDescription: 'Todos os projetos foram processados ou não há projetos submetidos.',
      filters: {
        title: 'Filtros',
        status: 'Status',
        priority: 'Prioridade',
        assignedTo: 'Atribuído para',
        submittedAfter: 'Submetido após',
        submittedBefore: 'Submetido antes',
        clear: 'Limpar filtros',
        apply: 'Aplicar'
      },
      actions: {
        review: 'Revisar',
        approve: 'Aprovar',
        reject: 'Rejeitar',
        requestChanges: 'Solicitar Alterações',
        assign: 'Atribuir',
        changePriority: 'Alterar Prioridade',
        viewHistory: 'Ver Histórico',
        bulkActions: 'Ações em Lote'
      },
      columns: {
        project: 'Projeto',
        company: 'Empresa',
        status: 'Status',
        priority: 'Prioridade',
        amount: 'Valor',
        submittedAt: 'Submetido em',
        deadline: 'Prazo',
        moderator: 'Moderador',
        actions: 'Ações'
      },
      status: {
        submitted: 'Submetido',
        under_review: 'Em Revisão',
        approved: 'Aprovado',
        rejected: 'Rejeitado',
        changes_requested: 'Alterações Solicitadas'
      },
      priority: {
        low: 'Baixa',
        normal: 'Normal',
        high: 'Alta',
        urgent: 'Urgente'
      },
      sorting: {
        title: 'Ordenar por',
        submittedAt: 'Data de Submissão',
        priority: 'Prioridade',
        amount: 'Valor',
        deadline: 'Prazo',
        order: 'Ordem',
        descending: 'Decrescente',
        ascending: 'Crescente'
      },
      statusLabels: {
        all: 'Todos os status',
        submitted: 'Submetido',
        under_review: 'Em Revisão',
        approved: 'Aprovado',
        rejected: 'Rejeitado',
        changes_requested: 'Alterações Solicitadas'
      },
      priorityLabels: {
        all: 'Todas as prioridades',
        low: 'Baixa',
        normal: 'Normal',
        high: 'Alta',
        urgent: 'Urgente'
      },
      pagination: {
        previous: 'Anterior',
        next: 'Próximo',
        page: 'Página {current} de {total}',
        projectsFound: '{count} projetos encontrados'
      }
    },
    dashboard: {
      title: 'Dashboard de Moderação',
      subtitle: 'Visão geral do sistema de moderação',
      stats: {
        totalPending: 'Projetos Pendentes',
        underReview: 'Em Revisão',
        approved: 'Aprovados (30d)',
        rejected: 'Rejeitados (30d)',
        overdue: 'Atrasados',
        highPriority: 'Alta Prioridade',
        avgReviewTime: 'Tempo Médio de Revisão',
        approvalRate: 'Taxa de Aprovação'
      },
      charts: {
        reviewTimes: 'Tempos de Revisão',
        statusDistribution: 'Distribuição por Status',
        moderatorWorkload: 'Carga de Trabalho dos Moderadores'
      }
    },
          review: {
        title: 'Revisar Projeto',
        projectInfo: 'Informações do Projeto',
        companyInfo: 'Informações da Empresa',
        documents: 'Documentos',
        history: 'Histórico de Moderação',
        notes: 'Notas da Moderação',
        notesPlaceholder: 'Adicione suas observações sobre este projeto...',
        decision: 'Decisão',
        reason: 'Motivo',
        reasonPlaceholder: 'Explique o motivo da sua decisão...',
        deadlineExtension: 'Extensão de Prazo',
        newDeadline: 'Novo Prazo',
        loading: 'Carregando dados do projeto...',
        notFound: 'Projeto não encontrado',
        backToQueue: 'Voltar para Fila de Moderação',
        approve: {
          title: 'Aprovar Projeto',
          description: 'Este projeto atende aos critérios e pode ser aprovado para captação.',
          successMessage: 'Projeto aprovado com sucesso!'
        },
        reject: {
          title: 'Rejeitar Projeto',
          description: 'Este projeto não atende aos critérios necessários.',
          successMessage: 'Projeto rejeitado com sucesso!'
        },
        requestChanges: {
          title: 'Solicitar Alterações',
          description: 'Este projeto precisa de ajustes antes da aprovação.',
          requiredChanges: 'Alterações Necessárias',
          requiredChangesPlaceholder: 'Descreva detalhadamente as alterações necessárias...',
          deadline: 'Prazo para Alterações',
          successMessage: 'Solicitação de alterações enviada com sucesso!'
        },
        priority: {
          title: 'Alterar Prioridade',
          current: 'Prioridade Atual',
          new: 'Nova Prioridade',
          reason: 'Motivo da Alteração (opcional)',
          reasonPlaceholder: 'Descreva o motivo da alteração de prioridade...',
          change: 'Alterar Prioridade',
          cancel: 'Cancelar'
        }
      },
    assign: {
      title: 'Atribuir Moderador',
      selectModerator: 'Selecionar Moderador',
      currentModerator: 'Moderador Atual',
      workload: 'Carga de Trabalho',
      activeProjects: 'projetos ativos',
      assignToMe: 'Atribuir para Mim',
      assignTo: 'Atribuir para',
      successMessage: 'Projeto atribuído com sucesso!'
    },
    priority: {
      title: 'Alterar Prioridade',
      currentPriority: 'Prioridade Atual',
      newPriority: 'Nova Prioridade',
      reason: 'Motivo da Alteração',
      reasonPlaceholder: 'Explique por que está alterando a prioridade...',
      successMessage: 'Prioridade alterada com sucesso!'
    },
    bulk: {
      title: 'Ações em Lote',
      selectedProjects: 'projetos selecionados',
      action: 'Ação',
      selectAction: 'Selecione uma ação',
      actions: {
        approve: 'Aprovar Todos',
        reject: 'Rejeitar Todos',
        assign: 'Atribuir Moderador',
        changePriority: 'Alterar Prioridade'
      },
      confirmApprove: 'Tem certeza que deseja aprovar todos os projetos selecionados?',
      confirmReject: 'Tem certeza que deseja rejeitar todos os projetos selecionados?',
      successMessage: 'Ação em lote executada com sucesso!'
    },
    history: {
      title: 'Histórico de Moderação',
      action: 'Ação',
      moderator: 'Moderador',
      date: 'Data',
      notes: 'Observações',
      actions: {
        submitted: 'Projeto submetido',
        assigned: 'Projeto atribuído',
        under_review: 'Revisão iniciada',
        approved: 'Projeto aprovado',
        rejected: 'Projeto rejeitado',
        changes_requested: 'Alterações solicitadas',
        resubmitted: 'Projeto reenviado',
        priority_changed: 'Prioridade alterada',
        note_added: 'Nota adicionada'
      }
    },
    fields: {
      company: 'Empresa',
      cnpj: 'CNPJ',
      location: 'Localização',
      requestedAmount: 'Valor Solicitado',
      createdBy: 'Criado por',
      submissionDate: 'Data de Submissão',
      reviewDeadline: 'Prazo de Revisão',
      overdue: 'VENCIDO',
      unassigned: 'Não atribuído',
      activeReviews: 'Revisões Ativas',
      overdue_: 'Atrasados',
      punctuality: 'Pontualidade',
      avgTime: 'Tempo Médio',
      quickActions: 'Ações Rápidas'
    },
    workload: {
      title: 'Carga de Trabalho dos Moderadores',
      moderator: 'Moderador',
      assignedProjects: 'Projetos Atribuídos',
      activeReviews: 'Revisões Ativas',
      overdueProjects: 'Projetos Atrasados',
      avgReviewTime: 'Tempo Médio',
      onTimePercentage: 'Taxa de Pontualidade',
      totalApproved: 'Aprovados (30d)',
      totalRejected: 'Rejeitados (30d)'
    },
    notifications: {
      newSubmission: 'Novo projeto submetido para moderação',
      deadlineApproaching: 'Prazo de revisão se aproximando',
      overdue: 'Projeto com prazo vencido',
      approved: 'Projeto aprovado',
      rejected: 'Projeto rejeitado',
      changesRequested: 'Alterações solicitadas',
      resubmitted: 'Projeto reenviado após alterações'
    },
    errors: {
      loadFailed: 'Falha ao carregar dados de moderação',
      actionFailed: 'Falha ao executar ação',
      unauthorized: 'Você não tem permissão para esta ação',
      projectNotFound: 'Projeto não encontrado',
      invalidStatus: 'Status inválido para esta ação',
      missingReason: 'Motivo é obrigatório para esta ação',
      missingNotes: 'Observações são obrigatórias'
    }
  },
  validation: {
    password: {
      minLength: 'A senha deve ter pelo menos 8 caracteres',
      uppercase: 'A senha deve conter pelo menos uma letra maiúscula',
      lowercase: 'A senha deve conter pelo menos uma letra minúscula',
      number: 'A senha deve conter pelo menos um número',
      special: 'A senha deve conter pelo menos um caractere especial'
    }
  },
  filters: {
    all: 'Todos',
    title: 'Filtros'
  },
  consent: {
    lgpdRights: 'Seus Direitos LGPD'
  },
  auth: {
    login: {
      title: 'Bem-vindo de volta',
      subtitle: 'Faça login em sua conta para continuar',
      email: 'E-mail',
      emailPlaceholder: 'Digite seu e-mail',
      password: 'Senha',
      passwordPlaceholder: 'Digite sua senha',
      rememberMe: 'Lembrar de mim',
      forgotPassword: 'Esqueceu a senha?',
      signIn: 'Entrar',
      signingIn: 'Entrando...',
      noAccount: 'Não tem uma conta?',
      createAccount: 'Cadastre-se aqui',
      signUpHere: 'Cadastre-se aqui',
      loginFailed: 'Falha no login. Tente novamente.',
      invalidCredentials: 'E-mail ou senha inválidos.',
      validation: {
        emailRequired: 'E-mail é obrigatório',
        emailInvalid: 'Digite um e-mail válido',
        passwordRequired: 'Senha é obrigatória',
        passwordTooShort: 'A senha deve ter pelo menos 6 caracteres'
      }
    },
    register: {
      title: 'Cadastro de Empresa Beneficiária',
      subtitle: 'Registre sua organização para criar projetos de impacto',
      steps: {
        companyInfo: 'Informações da Empresa',
        organizationDetails: 'Detalhes da Organização',
        impactFocus: 'Foco de Impacto',
        accountDetails: 'Dados da Conta'
      },
      companyInfo: {
        name: 'Nome da Empresa',
        namePlaceholder: 'Digite o nome da sua empresa',
        cnpj: 'CNPJ',
        cnpjPlaceholder: '00.000.000/0000-00',
        description: 'Descrição da Empresa',
        descriptionPlaceholder: 'Descreva brevemente sua empresa e missão...',
        foundedAt: 'Data de Fundação',
        foundedAtPlaceholder: 'Selecione a data de fundação',
        website: 'Website (opcional)',
        websitePlaceholder: 'https://www.suaempresa.com.br'
      },
      organizationDetails: {
        category: 'Categoria da Organização',
        categoryPlaceholder: 'Selecione o tipo de organização',
        region: 'Região de Atuação',
        regionPlaceholder: 'Digite a região onde atua',
        beneficiaries: 'Número de Beneficiários (estimado)',
        beneficiariesPlaceholder: 'Ex: 1000',
        impactDescription: 'Descrição do Impacto',
        impactDescriptionPlaceholder: 'Descreva o impacto social/ambiental da sua organização...'
      },
      impactFocus: {
        primarySdg: 'ODS Principal',
        primarySdgPlaceholder: 'Selecione o principal Objetivo de Desenvolvimento Sustentável',
        secondarySdgs: 'ODS Secundários (opcional)',
        secondarySdgsPlaceholder: 'Selecione ODS adicionais relacionados ao seu trabalho'
      },
      accountDetails: {
        email: 'E-mail do Responsável',
        emailPlaceholder: 'Digite o e-mail do responsável pela conta',
        password: 'Senha',
        passwordPlaceholder: 'Crie uma senha segura',
        confirmPassword: 'Confirmar Senha',
        confirmPasswordPlaceholder: 'Digite a senha novamente',
        responsibleName: 'Nome do Responsável',
        responsibleNamePlaceholder: 'Digite o nome completo do responsável'
      },
      categories: {
        ngo: 'ONG (Organização Não Governamental)',
        social_enterprise: 'Empresa Social',
        cooperative: 'Cooperativa',
        other: 'Outro'
      },
      sectors: {
        'Impact Investing': 'Investimento de Impacto',
        'Environmental NGO': 'ONG Ambiental',
        'Sustainable Agriculture': 'Agricultura Sustentável',
        'Social Inclusion': 'Inclusão Social',
        'Special Education and Social Inclusion': 'Educação Especial e Inclusão Social',
        'Philanthropy': 'Filantropia'
      },
      sdgs: {
        1: '1 - Erradicação da Pobreza',
        2: '2 - Fome Zero e Agricultura Sustentável',
        3: '3 - Saúde e Bem-Estar',
        4: '4 - Educação de Qualidade',
        5: '5 - Igualdade de Gênero',
        6: '6 - Água Potável e Saneamento',
        7: '7 - Energia Limpa e Acessível',
        8: '8 - Trabalho Decente e Crescimento Econômico',
        9: '9 - Indústria, Inovação e Infraestrutura',
        10: '10 - Redução das Desigualdades',
        11: '11 - Cidades e Comunidades Sustentáveis',
        12: '12 - Consumo e Produção Responsáveis',
        13: '13 - Ação Contra a Mudança Global do Clima',
        14: '14 - Vida na Água',
        15: '15 - Vida Terrestre',
        16: '16 - Paz, Justiça e Instituições Eficazes',
        17: '17 - Parcerias e Meios de Implementação'
      },
      validation: {
        nameRequired: 'Nome da empresa é obrigatório',
        nameMinLength: 'Nome deve ter pelo menos 3 caracteres',
        cnpjRequired: 'CNPJ é obrigatório',
        cnpjInvalid: 'CNPJ inválido',
        descriptionRequired: 'Descrição é obrigatória',
        descriptionMinLength: 'Descrição deve ter pelo menos 50 caracteres',
        foundedAtRequired: 'Data de fundação é obrigatória',
        websiteInvalid: 'URL do website inválida',
        categoryRequired: 'Categoria é obrigatória',
        regionRequired: 'Região é obrigatória',
        beneficiariesInvalid: 'Número de beneficiários deve ser um valor positivo',
        impactDescriptionRequired: 'Descrição do impacto é obrigatória',
        impactDescriptionMinLength: 'Descrição do impacto deve ter pelo menos 100 caracteres',
        primarySdgRequired: 'ODS principal é obrigatório',
        emailRequired: 'E-mail é obrigatório',
        emailInvalid: 'E-mail inválido',
        passwordRequired: 'Senha é obrigatória',
        passwordTooWeak: 'Senha muito fraca',
        confirmPasswordRequired: 'Confirmação de senha é obrigatória',
        passwordMismatch: 'As senhas não coincidem',
        responsibleNameRequired: 'Nome do responsável é obrigatório',
        responsibleNameMinLength: 'Nome do responsável deve ter pelo menos 3 caracteres'
      },
      buttons: {
        previous: 'Anterior',
        next: 'Próximo',
        register: 'Cadastrar Empresa',
        registering: 'Cadastrando...'
      },
      success: {
        title: 'Cadastro Realizado com Sucesso!',
        subtitle: 'Sua empresa foi registrada e está aguardando verificação.',
        description: 'Você receberá um e-mail quando sua empresa for verificada. Após a verificação, você poderá criar e submeter projetos para captação de recursos.',
        loginButton: 'Fazer Login'
      },
      alreadyHaveAccount: 'Já tem uma conta?',
      loginHere: 'Faça login aqui'
    },
    registerInvestor: {
      title: 'Cadastro de Empresa Investidora',
      subtitle: 'Registre sua organização para investir em projetos de impacto',
      steps: {
        companyInfo: 'Informações da Empresa',
        institutionalDetails: 'Detalhes Institucionais',
        investmentPreferences: 'Preferências de Investimento',
        accountDetails: 'Dados da Conta'
      },
      companyInfo: {
        name: 'Nome da Empresa',
        namePlaceholder: 'Digite o nome da sua empresa',
        cnpj: 'CNPJ',
        cnpjPlaceholder: '00.000.000/0000-00',
        description: 'Descrição da Empresa',
        descriptionPlaceholder: 'Descreva brevemente sua empresa e missão...',
        foundedAt: 'Data de Fundação',
        foundedAtPlaceholder: 'Selecione a data de fundação',
        website: 'Website (opcional)',
        websitePlaceholder: 'https://www.suaempresa.com.br'
      },
      institutionalDetails: {
        legalStructure: 'Estrutura Legal',
        legalStructurePlaceholder: 'Selecione a estrutura legal da empresa',
        sector: 'Setor de Atuação',
        sectorPlaceholder: 'Digite o setor principal de atuação',
        phone: 'Telefone da Empresa',
        phonePlaceholder: '+55 11 0000-0000',
        companyEmail: 'E-mail Corporativo',
        companyEmailPlaceholder: 'contato@suaempresa.com.br',
        zipCode: 'CEP',
        zipCodePlaceholder: '00000-000',
        streetAddress: 'Endereço',
        streetAddressPlaceholder: 'Rua, número, complemento',
        city: 'Cidade',
        cityPlaceholder: 'Digite a cidade',
        state: 'Estado',
        statePlaceholder: 'UF',
        country: 'País',
        countryPlaceholder: 'Brasil'
      },
      investmentPreferences: {
        donationAreas: 'Áreas de Doação',
        donationAreasPlaceholder: 'Selecione as áreas de interesse para doação',
        preferredRegions: 'Regiões Preferenciais',
        preferredRegionsPlaceholder: 'Selecione as regiões onde prefere investir',
        preferredStates: 'Estados Preferenciais',
        preferredStatesPlaceholder: 'Selecione os estados onde prefere investir',
        preferredSdgs: 'ODS Preferenciais',
        preferredSdgsPlaceholder: 'Selecione os Objetivos de Desenvolvimento Sustentável',
        preferredSectors: 'Setores Preferenciais',
        preferredSectorsPlaceholder: 'Digite os setores de interesse',
        minimumDonationAmount: 'Valor Mínimo de Doação',
        minimumDonationAmountPlaceholder: 'R$ 1.000,00',
        maximumDonationAmount: 'Valor Máximo de Doação',
        maximumDonationAmountPlaceholder: 'R$ 100.000,00',
        annualDonationBudget: 'Orçamento Anual para Doações',
        annualDonationBudgetPlaceholder: 'R$ 500.000,00',
        donationFrequency: 'Frequência de Doação',
        donationFrequencyPlaceholder: 'Selecione a frequência preferencial',
        isPublicProfile: 'Perfil Público',
        profileVisibility: 'Visibilidade do Perfil'
      },
      accountDetails: {
        email: 'E-mail do Responsável',
        emailPlaceholder: 'Digite o e-mail do responsável pela conta',
        password: 'Senha',
        passwordPlaceholder: 'Crie uma senha segura',
        confirmPassword: 'Confirmar Senha',
        confirmPasswordPlaceholder: 'Digite a senha novamente',
        responsibleName: 'Nome do Responsável',
        responsibleNamePlaceholder: 'Digite o nome completo do responsável',
        position: 'Cargo/Posição',
        positionPlaceholder: 'Ex: Diretor de Investimentos',
        department: 'Departamento',
        departmentPlaceholder: 'Ex: Investment Analysis',
        responsiblePhone: 'Telefone do Responsável',
        responsiblePhonePlaceholder: '+55 11 0000-0000'
      },
      legalStructures: {
        corporation: 'Sociedade Anônima',
        llc: 'Sociedade Limitada',
        foundation: 'Fundação',
        association: 'Associação',
        cooperative: 'Cooperativa',
        other: 'Outro'
      },
      donationAreas: {
        education: 'Educação',
        health: 'Saúde',
        environment: 'Meio Ambiente',
        social_inclusion: 'Inclusão Social',
        entrepreneurship: 'Empreendedorismo',
        culture: 'Cultura',
        sports: 'Esportes',
        technology: 'Tecnologia',
        human_rights: 'Direitos Humanos',
        gender_equality: 'Igualdade de Gênero',
        poverty_reduction: 'Redução da Pobreza',
        rural_development: 'Desenvolvimento Rural',
        urban_development: 'Desenvolvimento Urbano',
        disaster_relief: 'Socorro em Desastres'
      },
      donationFrequencies: {
        monthly: 'Mensal',
        quarterly: 'Trimestral',
        semiannual: 'Semestral',
        annual: 'Anual',
        flexible: 'Flexível'
      },
      profileVisibilities: {
        public: 'Público',
        anonymous: 'Anônimo',
        partners_only: 'Apenas Parceiros'
      },
      sdgs: {
        1: '1 - Erradicação da Pobreza',
        2: '2 - Fome Zero e Agricultura Sustentável',
        3: '3 - Saúde e Bem-Estar',
        4: '4 - Educação de Qualidade',
        5: '5 - Igualdade de Gênero',
        6: '6 - Água Potável e Saneamento',
        7: '7 - Energia Limpa e Acessível',
        8: '8 - Trabalho Decente e Crescimento Econômico',
        9: '9 - Indústria, Inovação e Infraestrutura',
        10: '10 - Redução das Desigualdades',
        11: '11 - Cidades e Comunidades Sustentáveis',
        12: '12 - Consumo e Produção Responsáveis',
        13: '13 - Ação Contra a Mudança Global do Clima',
        14: '14 - Vida na Água',
        15: '15 - Vida Terrestre',
        16: '16 - Paz, Justiça e Instituições Eficazes',
        17: '17 - Parcerias e Meios de Implementação'
      },
      validation: {
        nameRequired: 'Nome da empresa é obrigatório',
        nameMinLength: 'Nome deve ter pelo menos 3 caracteres',
        cnpjRequired: 'CNPJ é obrigatório',
        cnpjInvalid: 'CNPJ inválido',
        descriptionRequired: 'Descrição é obrigatória',
        descriptionMinLength: 'Descrição deve ter pelo menos 50 caracteres',
        foundedAtRequired: 'Data de fundação é obrigatória',
        websiteInvalid: 'URL do website inválida',
        legalStructureRequired: 'Estrutura legal é obrigatória',
        sectorRequired: 'Setor é obrigatório',
        phoneRequired: 'Telefone é obrigatório',
        phoneInvalid: 'Telefone inválido',
        companyEmailRequired: 'E-mail corporativo é obrigatório',
        companyEmailInvalid: 'E-mail corporativo inválido',
        zipCodeRequired: 'CEP é obrigatório',
        zipCodeInvalid: 'CEP inválido',
        streetAddressRequired: 'Endereço é obrigatório',
        cityRequired: 'Cidade é obrigatória',
        stateRequired: 'Estado é obrigatório',
        stateInvalid: 'Estado deve ter 2 caracteres',
        preferredSdgsRequired: 'Selecione pelo menos um ODS',
        donationAmountInvalid: 'Valor de doação inválido',
        maxLessThanMin: 'Valor máximo deve ser maior que o mínimo',
        emailRequired: 'E-mail é obrigatório',
        emailInvalid: 'E-mail inválido',
        passwordRequired: 'Senha é obrigatória',
        passwordTooWeak: 'Senha muito fraca',
        confirmPasswordRequired: 'Confirmação de senha é obrigatória',
        passwordMismatch: 'As senhas não coincidem',
        responsibleNameRequired: 'Nome do responsável é obrigatório',
        responsibleNameMinLength: 'Nome do responsável deve ter pelo menos 3 caracteres'
      },
      buttons: {
        previous: 'Anterior',
        next: 'Próximo',
        register: 'Cadastrar Empresa',
        registering: 'Cadastrando...'
      },
      success: {
        title: 'Cadastro Realizado com Sucesso!',
        subtitle: 'Sua empresa foi registrada e está aguardando verificação.',
        description: 'Você receberá um e-mail quando sua empresa for verificada e os documentos de conformidade forem aprovados. Após a verificação, você poderá investir em projetos de impacto.',
        loginButton: 'Fazer Login'
      },
      alreadyHaveAccount: 'Já tem uma conta?',
      loginHere: 'Faça login aqui'
    },
    features: {
      title: 'Por que escolher o É Divino?',
      subtitle: 'Junte-se à nossa comunidade de empresas investidoras e beneficiárias focadas em impacto',
      verifiedImpact: {
        title: 'Impacto Verificado',
        description: 'Todos os projetos passam por rigorosa verificação para garantir impacto social e ambiental real e mensurável.'
      },
      secureTransactions: {
        title: 'Transações Seguras',
        description: 'Segurança de nível bancário garante que seus investimentos e dados estejam sempre protegidos.'
      },
      transparentReporting: {
        title: 'Relatórios Transparentes',
        description: 'Acompanhamento em tempo real do progresso e relatórios detalhados de impacto mantêm você informado.'
      }
    },
    roles: {
      admin: 'Administrador',
      company: 'Empresa Beneficiária',
      investor_company: 'Empresa Investidora',
      super_admin: 'Super Administrador'
    }
  },
  home: {
    title: 'Projetos',
    subtitle: 'Descubra iniciativas que estão transformando o Brasil',
    projectFound: 'projeto encontrado',
    projectsFound: 'projetos encontrados',
    filters: {
      segment: 'Segmento',
      sdg: 'ODS',
      theme: 'Tema',
    }
  },
  marketplace: {
    title: 'Projetos Disponíveis',
    subtitle: 'Explore projetos verificados com impacto social, ambiental e cultural.',
    searchPlaceholder: 'Buscar projetos...',
    noProjectsFound: 'Nenhum projeto encontrado com os filtros selecionados.',
    errorLoadingProjects: 'Falha ao carregar projetos. Por favor, tente novamente.',
  },
  navbar: {
    projects: 'Projetos',
    startProject: 'Iniciar um Projeto',
    investor: 'Área do Investidor',
    company: 'Área da Empresa',
    investorCompany: 'Área da Empresa Investidora',
    beneficiaryCompany: 'Área da Empresa Beneficiária',
    login: 'Entrar'
  },
  searchBar: {
    placeholder: 'Buscar projeto por nome...'
  },
  projectDetails: {
    editable: 'Editável',
    currentFunding: 'Financiamento atual',
    supportProject: 'Apoiar este projeto',
    location: 'Localização',
    projectNotFound: 'Projeto não encontrado',
    failedToLoad: 'Falha ao carregar detalhes do projeto. Por favor, tente novamente mais tarde.',
    aboutProject: 'Sobre o Projeto',
    progress: 'Progresso',
    targetAmount: 'Valor Meta',
    currentAmount: 'Valor Atual',
    sustainableDevelopmentGoals: 'Objetivos de Desenvolvimento Sustentável',
    sdgContribution: 'Este projeto contribui para {count} {singular} de Desenvolvimento Sustentável:',
    sdgSingular: 'Objetivo',
    sdgPlural: 'Objetivos',
    impactMetrics: 'Métricas de Impacto',
    aboutCompany: 'Sobre a Empresa',
    impactFocus: 'Foco de Impacto',
    founded: 'Fundada',
    impactDescription: 'Descrição do Impacto',
    executiveSummary: 'Resumo Executivo',
    objectives: 'Objetivos',
    generalObjective: 'Objetivo Geral',
    specificObjectives: 'Objetivos Específicos',
    targetAudience: 'Público-Alvo',
    fullDescription: 'Descrição Completa',
    methodology: 'Metodologia',
    timeline: 'Cronograma',
    startDate: 'Data de Início',
    endDate: 'Data de Término',
    duration: 'Duração',
    months: 'meses',
    timelineDescription: 'Descrição do Cronograma',
    successIndicators: 'Indicadores de Sucesso',
    indicatorsInDevelopment: 'Indicadores em definição',
    sdgsInDevelopment: 'ODSs em definição',
    investmentTarget: 'Meta de Investimento',
    estimatedBeneficiaries: 'Beneficiários Estimados',
    people: 'pessoas',
    disbursementMethod: 'Método de Repasse',
    otherFundingSources: 'Outras Fontes de Financiamento',
    otherFundingAmount: 'Valor de Outras Fontes',
    beneficiaryCompany: 'Empresa Beneficiária',
    cnpj: 'CNPJ',
    viewCompanyProfile: 'Ver Perfil da Empresa',
    investInProject: 'Investir no Projeto',
    share: 'Compartilhar',
    notDefined: 'Não definida',
    status: {
      draft: 'Rascunho',
      submitted: 'Submetido',
      under_review: 'Em análise',
      approved: 'Aprovado',
      rejected: 'Rejeitado',
      active: 'Ativo',
      completed: 'Concluído',
      cancelled: 'Cancelado',
      suspended: 'Suspenso'
    },
    disbursementMethods: {
      lump_sum: 'Valor Único',
      by_phases: 'Por Fases',
      monthly: 'Mensal',
      quarterly: 'Trimestral',
      milestone_based: 'Por Marcos',
      reimbursement: 'Reembolso',
      other: 'Outro'
    },
    impactAreas: {
      education: 'Educação',
      health: 'Saúde',
      environment: 'Meio Ambiente',
      social_inclusion: 'Inclusão Social',
      entrepreneurship: 'Empreendedorismo',
      culture: 'Cultura',
      sports: 'Esportes',
      technology: 'Tecnologia',
      human_rights: 'Direitos Humanos',
      gender_equality: 'Igualdade de Gênero',
      poverty_reduction: 'Redução da Pobreza',
      rural_development: 'Desenvolvimento Rural',
      urban_development: 'Desenvolvimento Urbano',
      disaster_relief: 'Socorro a Desastres',
      food_security: 'Segurança Alimentar',
      water_sanitation: 'Água e Saneamento',
      renewable_energy: 'Energia Renovável',
      economic_development: 'Desenvolvimento Econômico',
      infrastructure: 'Infraestrutura',
      capacity_building: 'Capacitação'
    },
    // Impact Score specific messages
    impactScore: 'Pontuação de Impacto',
    impactScoreLabel: 'Impacto',
    impactScoreDescription: 'Esta pontuação reflete o potencial de impacto social e ambiental do projeto baseado em múltiplos fatores incluindo número de beneficiários, alinhamento aos ODS, e eficiência do investimento.',
    impactScoreExcellent: 'Excelente',
    impactScoreGood: 'Bom',
    impactScoreMedium: 'Médio', 
    impactScoreLow: 'Baixo',
    impactScoreCalculating: 'Calculando impacto...',
    impactScoreNotAvailable: 'Pontuação não disponível',
  },
  company: {
    foundedAt: 'Fundação',
    region: 'Região',
    beneficiaries: 'Beneficiários',
    status: 'Status',
    category: {
      ngo: 'ONG',
      social_enterprise: 'Empresa Social',
      cooperative: 'Cooperativa',
      other: 'Outro'
    },
    sector: {
      'Impact Investing': 'Investimento de Impacto',
      'Environmental NGO': 'ONG Ambiental',
      'Sustainable Agriculture': 'Agricultura Sustentável',
      'Social Inclusion': 'Inclusão Social',
      'Special Education and Social Inclusion': 'Educação Especial e Inclusão Social',
      'Philanthropy': 'Filantropia'
    },
    verificationStatus: {
      pending: 'Pendente',
      verified: 'Verificado',
      rejected: 'Rejeitado'
    },
    noProjects: 'Esta empresa ainda não possui projetos cadastrados.',
    createProject: 'Criar Novo Projeto',
    projectStats: {
      totalInvestors: 'Total de Investidores',
      totalInvestorCompanies: 'Total de Empresas Investidoras',
      totalRaised: 'Valor Captado',
      targetAmount: 'Meta',
      progress: 'Progresso',
      activeInvestments: 'Investimentos Ativos',
      averageInvestment: 'Investimento Médio',
      lastMonthInvestments: 'Investimentos no Último Mês',
      funded: 'Financiado',
      investorCompanies: 'empresas investidoras'
    },
    projectList: {
      title: 'Seus Projetos',
      active: 'Projetos Ativos',
      completed: 'Projetos Concluídos',
      draft: 'Rascunhos'
    },
    investorList: {
      title: 'Empresas Investidoras',
      noInvestors: 'Este projeto ainda não possui empresas investidoras.',
      searchPlaceholder: 'Buscar empresa investidora...',
      filters: {
        all: 'Todas',
        active: 'Ativas',
        pending: 'Pendentes'
      }
    },
    companyInfo: {
      about: 'Sobre a Empresa',
      founded: 'Fundada em',
      website: 'Website',
      cnpj: 'CNPJ'
    },
    investments: {
      title: 'Investimentos Recebidos',
      subtitle: 'Acompanhe todos os investimentos realizados em seus projetos',
      totalReceived: 'Total Recebido',
      averageInvestment: 'Média por Investimento',
      totalInvestors: 'Total de Investidores',
      totalInvestorCompanies: 'Total de Empresas Investidoras',
      period: 'Período',
      status: 'Status',
      investor: 'Investidor',
      investorCompany: 'Empresa Investidora',
      noInvestments: 'Nenhum investimento encontrado',
      adjustFilters: 'Tente ajustar os filtros',
      periods: {
        week: 'Última Semana',
        month: 'Último Mês',
        year: 'Último Ano'
      },
      statusOptions: {
        all: 'Todos',
        active: 'Ativos',
        completed: 'Concluídos',
        pending: 'Pendentes'
      }
    },
    team: {
      title: 'Equipe da Empresa',
      subtitle: 'Gerencie os representantes da sua empresa',
      addMember: 'Adicionar Representante',
      removeMember: 'Remover Representante'
    }
  },
  investorCompany: {
    title: 'Gestão de Investimentos da Empresa',
    subtitle: 'Gerencie o portfólio de investimentos da sua empresa',
    dashboard: {
      title: 'Dashboard Corporativo',
      totalInvested: 'Total Investido',
      activeInvestments: 'Investimentos Ativos',
      portfolioPerformance: 'Performance do Portfólio',
      impactMetrics: 'Métricas de Impacto'
    },
    portfolio: {
      title: 'Portfólio de Investimentos',
      subtitle: 'Visão completa dos investimentos da empresa',
      filters: {
        all: 'Todos',
        active: 'Ativos',
        completed: 'Concluídos',
        pending: 'Pendentes'
      }
    },
    team: {
      title: 'Equipe de Investimentos',
      subtitle: 'Gerencie os representantes da empresa',
      addMember: 'Adicionar Representante',
      removeMember: 'Remover Representante'
    },
    analytics: {
      title: 'Análise de Investimentos',
      subtitle: 'Relatórios detalhados e análise de performance',
      monthlyReport: 'Relatório Mensal',
      yearlyReport: 'Relatório Anual',
      impactReport: 'Relatório de Impacto'
    }
  },
  beneficiaryCompany: {
    title: 'Área da Empresa Beneficiária',
    subtitle: 'Gerencie seus projetos e acompanhe investimentos recebidos',
    foundedAt: 'Fundação',
    region: 'Região',
    beneficiaries: 'Beneficiários',
    status: 'Status',
    category: {
      ngo: 'ONG',
      social_enterprise: 'Empresa Social',
      cooperative: 'Cooperativa',
      other: 'Outro'
    },
    verificationStatus: {
      pending: 'Pendente',
      verified: 'Verificado',
      rejected: 'Rejeitado'
    },
    noProjects: 'Esta empresa ainda não possui projetos cadastrados.',
    createProject: 'Criar Novo Projeto',
    projectStats: {
      totalInvestorCompanies: 'Total de Empresas Investidoras',
      totalRaised: 'Valor Captado',
      targetAmount: 'Meta',
      progress: 'Progresso',
      activeInvestments: 'Investimentos Ativos',
      averageInvestment: 'Investimento Médio',
      lastMonthInvestments: 'Investimentos no Último Mês',
      funded: 'Financiado',
      investorCompanies: 'empresas investidoras'
    },
    projectList: {
      title: 'Seus Projetos',
      active: 'Projetos Ativos',
      completed: 'Projetos Concluídos',
      draft: 'Rascunhos'
    },
    investorList: {
      title: 'Empresas Investidoras',
      noInvestors: 'Este projeto ainda não possui empresas investidoras.',
      searchPlaceholder: 'Buscar empresa investidora...',
      filters: {
        all: 'Todas',
        active: 'Ativas',
        pending: 'Pendentes'
      }
    },
    companyInfo: {
      about: 'Sobre a Empresa',
      founded: 'Fundada em',
      website: 'Website',
      cnpj: 'CNPJ'
    },
    investments: {
      title: 'Investimentos Recebidos',
      subtitle: 'Acompanhe todos os investimentos realizados em seus projetos',
      totalReceived: 'Total Recebido',
      averageInvestment: 'Média por Investimento',
      totalInvestorCompanies: 'Total de Empresas Investidoras',
      period: 'Período',
      status: 'Status',
      investorCompany: 'Empresa Investidora',
      noInvestments: 'Nenhum investimento encontrado',
      adjustFilters: 'Tente ajustar os filtros',
      periods: {
        week: 'Última Semana',
        month: 'Último Mês',
        year: 'Último Ano'
      },
      statusOptions: {
        all: 'Todos',
        active: 'Ativos',
        completed: 'Concluídos',
        pending: 'Pendentes'
      }
    },
    team: {
      title: 'Equipe da Empresa',
      subtitle: 'Gerencie os representantes da sua empresa',
      addMember: 'Adicionar Representante',
      removeMember: 'Remover Representante'
    }
  },
  investor: {
    title: 'Meus Investimentos',
    subtitle: 'Acompanhe seu portfólio de investimentos',
    noInvestments: 'Você ainda não possui investimentos',
    startInvesting: 'Começar a Investir',
    activeInvestments: 'Investimentos Ativos',
    pastInvestments: 'Investimentos Anteriores',
    investmentDetails: {
      invested: 'Valor Investido',
      currentValue: 'Valor Atual',
      returnRate: 'Taxa de Retorno',
      investedAt: 'Data do Investimento',
      status: 'Status'
    },
    status: {
      active: 'Ativo',
      completed: 'Concluído',
      pending: 'Pendente'
    }
  },
  beneficiary: {
  }
};