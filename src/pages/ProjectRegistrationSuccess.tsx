import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { designSystem } from '../styles/components';
import { projectApi } from '../services/projectApi';
import { isValidSubmissionAccess, clearSubmissionSuccess } from '../utils/submissionTracking';

export const ProjectRegistrationSuccess = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [projectName, setProjectName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isValidAccess, setIsValidAccess] = useState(false);

  useEffect(() => {
    const validateAccessAndLoadProject = async () => {
      if (!id) {
        navigate('/');
        return;
      }

      // Check if this is a valid access (user just submitted this project)
      if (!isValidSubmissionAccess(Number(id))) {
        // Invalid or no submission data found, redirect to project details
        navigate(`/projects/${id}`);
        return;
      }

      try {
        // Valid access - clear the session storage and load project info
        clearSubmissionSuccess();
        setIsValidAccess(true);

        // Load project information
        const project = await projectApi.getById(Number(id));
        setProjectName(project.name);
      } catch (error) {
        console.error('Error loading project:', error);
        // On error, redirect to project details
        navigate(`/projects/${id}`);
        return;
      } finally {
        setIsLoading(false);
      }
    };

    validateAccessAndLoadProject();
  }, [id, navigate]);

  const handleViewProject = () => {
    if (id) {
      navigate(`/projects/${id}`);
    }
  };

  const handleViewMyProjects = () => {
    navigate('/my-projects');
  };

  if (isLoading || !isValidAccess) {
    return (
      <Layout>
        <div className={designSystem.loading}>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy-700"></div>
          <p className="mt-4 text-gray-600">Validando acesso...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={designSystem.container}>
        <NavigationHeader 
          showBack={false}
          actions={[
            { 
              label: 'Meus Projetos', 
              onClick: handleViewMyProjects, 
              variant: 'outline' 
            }
          ]}
        />

        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <div className={designSystem.card.padding.lg}>
              {/* Success Icon */}
              <div className="mx-auto mb-8 w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <svg 
                  className="w-12 h-12 text-green-600" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M5 13l4 4L19 7" 
                  />
                </svg>
              </div>

              {/* Success Message */}
              <h1 className={`${designSystem.heading.h1} mb-4 text-green-700`}>
                Projeto Enviado com Sucesso!
              </h1>

              {projectName && (
                <h2 className={`${designSystem.heading.h3} mb-6 text-navy-700`}>
                  "{projectName}"
                </h2>
              )}

              <div className="space-y-6 text-left mb-8">
                {/* Thank You Message */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h3 className="font-semibold text-green-800 mb-2">
                    Obrigado por fazer parte da nossa comunidade! 💚
                  </h3>
                  <p className={`${designSystem.heading.body} text-green-700`}>
                    Seu projeto foi recebido e será uma importante contribuição para 
                    o ecossistema de investimento social da plataforma É Divino.
                  </p>
                </div>

                {/* Moderation Process Info */}
                <div className="bg-navy-50 border border-navy-200 rounded-xl p-6">
                  <h3 className="font-semibold text-navy-800 mb-3 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Próximos Passos - Processo de Validação
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <span className="inline-block w-6 h-6 bg-navy-700 text-white rounded-full text-xs font-semibold flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">1</span>
                      <p className={designSystem.heading.body}>
                        <strong>Análise Técnica:</strong> Nossa equipe de moderação irá revisar 
                        todos os aspectos do seu projeto, incluindo documentação, viabilidade 
                        e alinhamento com os Objetivos de Desenvolvimento Sustentável (ODS).
                      </p>
                    </div>
                    <div className="flex items-start">
                      <span className="inline-block w-6 h-6 bg-navy-700 text-white rounded-full text-xs font-semibold flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">2</span>
                      <p className={designSystem.heading.body}>
                        <strong>Tempo de Resposta:</strong> O processo de validação geralmente 
                        leva entre 3 a 7 dias úteis, dependendo da complexidade do projeto.
                      </p>
                    </div>
                    <div className="flex items-start">
                      <span className="inline-block w-6 h-6 bg-navy-700 text-white rounded-full text-xs font-semibold flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">3</span>
                      <p className={designSystem.heading.body}>
                        <strong>Notificação:</strong> Você receberá uma notificação por email 
                        assim que a análise for concluída, informando se o projeto foi aprovado 
                        ou se são necessários ajustes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Informações Importantes
                  </h3>
                  <ul className={`${designSystem.heading.body} text-blue-700 space-y-1 ml-4`}>
                    <li className="list-disc">Você pode acompanhar o status do seu projeto na página "Meus Projetos"</li>
                    <li className="list-disc">Mesmo durante a análise, você pode visualizar e editar seu projeto se necessário</li>
                    <li className="list-disc">Caso sejam solicitados ajustes, você será notificado com instruções específicas</li>
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="primary" 
                  onClick={handleViewProject}
                  className="min-w-[200px]"
                >
                  Ver Detalhes do Projeto
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleViewMyProjects}
                  className="min-w-[200px]"
                >
                  Ver Todos os Meus Projetos
                </Button>
              </div>

              {/* Footer Message */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className={`${designSystem.heading.caption} text-center`}>
                  Tem dúvidas sobre o processo? Entre em contato conosco através do 
                  <button className="text-navy-600 hover:text-navy-800 underline ml-1">
                    suporte técnico
                  </button>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}; 