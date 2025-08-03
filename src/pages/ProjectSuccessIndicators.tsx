import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, CubeIcon } from '@heroicons/react/24/outline';
import { SuccessIndicatorsManager } from '../components/business/SuccessIndicatorsManager';
import { Button } from '../components/ui/Button';
import { messages } from '../i18n/messages';

const ProjectSuccessIndicators: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  if (!projectId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">{messages.projectSuccessIndicators.projectNotFound}</h2>
          <p className="text-gray-600 mt-2">{messages.projectSuccessIndicators.projectIdRequired}</p>
          <Link to="/projects" className="mt-4 inline-block">
            <Button>{messages.projectSuccessIndicators.backToProjects}</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link 
                to={`/projects/${projectId}`}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeftIcon className="h-5 w-5" />
                <span>{messages.projectSuccessIndicators.backToProject}</span>
              </Link>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              {messages.projectSuccessIndicators.title}
            </h1>
            <div></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Introduction */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Gerenciamento de Indicadores de Sucesso
            </h2>
            <p className="text-gray-600 mb-4">
              {messages.projectSuccessIndicators.benefits.title}
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>{messages.projectSuccessIndicators.benefits.trackProgress}</li>
              <li>{messages.projectSuccessIndicators.benefits.demonstrateImpact}</li>
              <li>{messages.projectSuccessIndicators.benefits.justifyInvestment}</li>
              <li>{messages.projectSuccessIndicators.benefits.identifyAdjustments}</li>
              <li>{messages.projectSuccessIndicators.benefits.facilitateCommunication}</li>
            </ul>
          </div>

          {/* Types of Indicators Info */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-md font-semibold text-gray-900 mb-4">
              Tipos de Indicadores
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">🔢 Quantitativo</h4>
                <p className="text-sm text-gray-600">
                  Métricas numéricas objetivas como número de beneficiários, 
                  percentual de conclusão, valores financeiros.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Qualitativo</h4>
                <p className="text-sm text-gray-600">
                  Avaliações subjetivas como satisfação, qualidade dos serviços, 
                  percepções da comunidade.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Impacto</h4>
                <p className="text-sm text-gray-600">
                  Mudanças de longo prazo resultantes do projeto, como melhoria 
                  na qualidade de vida ou meio ambiente.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <CubeIcon className="w-5 h-5 text-navy-600" />
                  Produto
                </h4>
                <p className="text-sm text-gray-600">
                  Entregáveis diretos do projeto como cursos realizados, 
                  equipamentos instalados, pessoas treinadas.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Resultado</h4>
                <p className="text-sm text-gray-600">
                  Efeitos imediatos dos produtos como aumento de conhecimento, 
                  mudanças de comportamento.
                </p>
              </div>
            </div>
          </div>

          {/* Success Indicators Manager */}
          <div className="bg-white rounded-lg shadow p-6">
            <SuccessIndicatorsManager 
              projectId={parseInt(projectId) || 0}
              isEditable={true}
              showProgress={true}
            />
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-md font-semibold text-blue-900 mb-4">
              Dicas para Bons Indicadores
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="font-medium text-blue-900 mb-2">{messages.projectSuccessIndicators.smart.title}</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>{messages.projectSuccessIndicators.smart.specific}</li>
                  <li>{messages.projectSuccessIndicators.smart.measurable}</li>
                  <li>{messages.projectSuccessIndicators.smart.achievable}</li>
                  <li>{messages.projectSuccessIndicators.smart.relevant}</li>
                  <li>{messages.projectSuccessIndicators.smart.timeBound}</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">{messages.projectSuccessIndicators.bestPractices.title}</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Use 3-5 indicadores principais</li>
                  <li>• Defina fonte de dados confiável</li>
                  <li>• Estabeleça responsáveis pela coleta</li>
                  <li>• Revise periodicamente os valores</li>
                  <li>• Documente métodos de verificação</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSuccessIndicators; 