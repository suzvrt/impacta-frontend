import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { companiesApi } from '../services/api';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Layout } from "../components/layout/Layout";
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/ui/PageLayout';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { Badge } from '../components/ui/Badge';
import { SDGBadge } from '../components/sdg/SDGBadge';
import { designSystem } from '../styles/components';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { messages } from '../i18n/messages';
import { 
  BuildingOfficeIcon, 
  GlobeAltIcon, 
  CalendarIcon, 
  MapPinIcon,
  ChartBarIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  HeartIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline';

interface CompanyProfileData {
  id: number;
  type: 'beneficiary' | 'investor';
  name: string;
  description?: string;
  website?: string;
  foundedAt: string;
  sector?: string;
  city?: string;
  state?: string;
  country?: string;
  // Beneficiary-specific
  category?: string;
  primarySdg?: string;
  secondarySdgs?: string[];
  beneficiaries?: string;
  region?: string;
  impactDescription?: string;
  verificationStatus?: string;
  // Investor-specific
  legalStructure?: string;
  complianceStatus?: string;
  totalInvested?: number;
  activeInvestments?: number;
  // Profile statistics
  stats: {
    totalProjectsCreated?: number;
    totalFundingReceived?: number;
    totalBeneficiariesImpacted?: number;
    activeProjects?: number;
    totalInvested?: number;
    totalProjectsSupported?: number;
    activeInvestments?: number;
    averageInvestment?: number;
  };
  // Recent activity
  recentProjects?: Array<{
    id: number;
    name: string;
    description: string;
    sdgs: string[];
    currentFunding: number;
    targetAmount: number;
    status: string;
    createdAt: string;
  }>;
  recentInvestments?: Array<{
    id: number;
    projectId: number;
    projectName: string;
    amount: number;
    investedAt: string;
    status: string;
    returnRate: number;
    project?: {
      id: number;
      name: string;
      sdgs: string[];
      companyName?: string;
    };
  }>;
}

export const CompanyProfile = () => {
  const { type, id } = useParams<{ type: 'beneficiary' | 'investor'; id: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<CompanyProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!id || !type) return;

      try {
        setLoading(true);
        const parsedId = parseInt(id, 10);
        if (isNaN(parsedId) || parsedId <= 0) {
          setError('ID da empresa inválido');
          return;
        }
        
        const profileData = await companiesApi.getPublicProfile(parsedId, type);
        if (profileData) {
          setProfile(profileData);
        } else {
          setError('Perfil da empresa não encontrado');
        }
      } catch (err) {
        setError('Erro ao carregar perfil da empresa');
        console.error('Error fetching company profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id, type]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  // Helper function to translate project status to Portuguese
  const getProjectStatusText = (status: string) => {
    return messages.projectDetails.status[status as keyof typeof messages.projectDetails.status] || status;
  };

  // Helper function to translate company category to Portuguese
  const getCategoryText = (category: string) => {
    return messages.company.category[category as keyof typeof messages.company.category] || category;
  };

  // Helper function to translate company sector to Portuguese
  const getSectorText = (sector: string) => {
    return messages.company.sector[sector as keyof typeof messages.company.sector] || sector;
  };

  const getVerificationBadge = (status?: string) => {
    switch (status) {
      case 'verified':
        return <Badge variant="success" size="sm">Verificada</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Pendente</Badge>;
      default:
        return <Badge variant="secondary" size="sm">Não verificada</Badge>;
    }
  };

  const getComplianceBadge = (status?: string) => {
    switch (status) {
      case 'approved':
        return <Badge variant="success" size="sm">Aprovada</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Em análise</Badge>;
      default:
        return <Badge variant="secondary" size="sm">Pendente</Badge>;
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className={designSystem.loading}>
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (error || !profile) {
    return (
      <Layout>
        <PageLayout title="Perfil da Empresa">
          <div className="text-center py-12">
            <p className={designSystem.heading.h3}>{error || 'Perfil não encontrado'}</p>
          </div>
        </PageLayout>
      </Layout>
    );
  }

  // Navigation actions for the header
  const navigationActions = [
    {
      label: 'Ver Todas as Empresas',
      onClick: () => navigate('/companies'),
      variant: 'outline' as const,
    },
    {
      label: 'Ver Projetos',
      onClick: () => navigate('/projects'),
      variant: 'outline' as const,
    },
  ];

  return (
    <Layout>
      <PageLayout title={profile.name}>
        {/* Navigation Header */}
        <NavigationHeader
          showBack={true}
          actions={navigationActions}
        />

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <BuildingOfficeIcon className="h-8 w-8" />
                <div>
                  <h1 className="text-3xl font-bold">{profile.name}</h1>
                  <p className="text-primary-100 text-lg">
                    {profile.type === 'beneficiary' ? 'Organização Beneficiária' : 'Empresa Investidora'}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mb-4">
                {profile.type === 'beneficiary' && profile.verificationStatus && 
                  getVerificationBadge(profile.verificationStatus)
                }
                {profile.type === 'investor' && profile.complianceStatus && 
                  getComplianceBadge(profile.complianceStatus)
                }
                {profile.sector && (
                  <Badge variant="secondary" size="sm">{getSectorText(profile.sector)}</Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-primary-100">
                {profile.foundedAt && (
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4" />
                    <span>Fundada em {formatDate(profile.foundedAt)}</span>
                  </div>
                )}
                {(profile.city || profile.state) && (
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{profile.city}{profile.city && profile.state && ', '}{profile.state}</span>
                  </div>
                )}
                {profile.website && (
                  <div className="flex items-center gap-2">
                    <GlobeAltIcon className="h-4 w-4" />
                    <a 
                      href={profile.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white underline"
                    >
                      Website
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {profile.description && (
          <Card className="mb-8">
            <h2 className={`${designSystem.heading.h2} mb-4`}>Sobre a Empresa</h2>
            <p className={`${designSystem.heading.body} text-lg leading-relaxed`}>
              {profile.description}
            </p>
          </Card>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {profile.type === 'beneficiary' && (
            <>
              {profile.stats.totalProjectsCreated !== undefined && (
                <div className="bg-primary-50/50 backdrop-blur-sm rounded-xl p-4 border border-primary-100">
                  <div className="flex items-center gap-3 mb-2">
                    <ChartBarIcon className="h-6 w-6 text-primary-600" />
                    <p className="text-sm text-primary-900/70 font-medium">Projetos Criados</p>
                  </div>
                  <p className="text-2xl font-bold text-primary-900">
                    {formatNumber(profile.stats.totalProjectsCreated)}
                  </p>
                </div>
              )}
              
              {profile.stats.totalFundingReceived !== undefined && (
                <div className="bg-green-50/50 backdrop-blur-sm rounded-xl p-4 border border-green-100">
                  <div className="flex items-center gap-3 mb-2">
                    <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
                    <p className="text-sm text-green-900/70 font-medium">Financiamento Recebido</p>
                  </div>
                  <p className="text-2xl font-bold text-green-900">
                    {formatCurrency(profile.stats.totalFundingReceived)}
                  </p>
                </div>
              )}
              
              {profile.stats.totalBeneficiariesImpacted !== undefined && (
                <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <UserGroupIcon className="h-6 w-6 text-blue-600" />
                    <p className="text-sm text-blue-900/70 font-medium">Beneficiários Impactados</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-900">
                    {formatNumber(profile.stats.totalBeneficiariesImpacted)}
                  </p>
                </div>
              )}
              
              {profile.stats.activeProjects !== undefined && (
                <div className="bg-orange-50/50 backdrop-blur-sm rounded-xl p-4 border border-orange-100">
                  <div className="flex items-center gap-3 mb-2">
                    <TrophyIcon className="h-6 w-6 text-orange-600" />
                    <p className="text-sm text-orange-900/70 font-medium">Projetos Ativos</p>
                  </div>
                  <p className="text-2xl font-bold text-orange-900">
                    {formatNumber(profile.stats.activeProjects)}
                  </p>
                </div>
              )}
            </>
          )}

          {profile.type === 'investor' && (
            <>
              {profile.stats.totalInvested !== undefined && (
                <div className="bg-primary-50/50 backdrop-blur-sm rounded-xl p-4 border border-primary-100">
                  <div className="flex items-center gap-3 mb-2">
                    <BanknotesIcon className="h-6 w-6 text-primary-600" />
                    <p className="text-sm text-primary-900/70 font-medium">Total Investido</p>
                  </div>
                  <p className="text-2xl font-bold text-primary-900">
                    {formatCurrency(profile.stats.totalInvested)}
                  </p>
                </div>
              )}
              
              {profile.stats.totalProjectsSupported !== undefined && (
                <div className="bg-green-50/50 backdrop-blur-sm rounded-xl p-4 border border-green-100">
                  <div className="flex items-center gap-3 mb-2">
                    <HeartIcon className="h-6 w-6 text-green-600" />
                    <p className="text-sm text-green-900/70 font-medium">Projetos Apoiados</p>
                  </div>
                  <p className="text-2xl font-bold text-green-900">
                    {formatNumber(profile.stats.totalProjectsSupported)}
                  </p>
                </div>
              )}
              
              {profile.stats.totalBeneficiariesImpacted !== undefined && (
                <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-4 border border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <UserGroupIcon className="h-6 w-6 text-blue-600" />
                    <p className="text-sm text-blue-900/70 font-medium">Beneficiários Impactados</p>
                  </div>
                  <p className="text-2xl font-bold text-blue-900">
                    {formatNumber(profile.stats.totalBeneficiariesImpacted)}
                  </p>
                </div>
              )}
              
              {profile.stats.averageInvestment !== undefined && (
                <div className="bg-orange-50/50 backdrop-blur-sm rounded-xl p-4 border border-orange-100">
                  <div className="flex items-center gap-3 mb-2">
                    <ChartBarIcon className="h-6 w-6 text-orange-600" />
                    <p className="text-sm text-orange-900/70 font-medium">Investimento Médio</p>
                  </div>
                  <p className="text-2xl font-bold text-orange-900">
                    {formatCurrency(profile.stats.averageInvestment)}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Beneficiary-specific sections */}
        {profile.type === 'beneficiary' && (
          <>
            {/* Impact Focus */}
            {(profile.primarySdg || profile.secondarySdgs?.length) && (
              <Card className="mb-8">
                <h2 className={`${designSystem.heading.h2} mb-4`}>Foco de Impacto</h2>
                <div className="space-y-4">
                  {profile.primarySdg && (
                    <div>
                      <h3 className="font-semibold mb-2">ODS Principal</h3>
                      <SDGBadge sdg={parseInt(profile.primarySdg)} size="lg" />
                    </div>
                  )}
                  {profile.secondarySdgs && profile.secondarySdgs.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-2">ODS Secundários</h3>
                      <div className="flex flex-wrap gap-2">
                        {profile.secondarySdgs.map((sdg) => (
                          <SDGBadge key={sdg} sdg={parseInt(sdg)} size="sm" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Impact Description */}
            {profile.impactDescription && (
              <Card className="mb-8">
                <h2 className={`${designSystem.heading.h2} mb-4`}>Descrição do Impacto</h2>
                <p className={`${designSystem.heading.body} leading-relaxed`}>
                  {profile.impactDescription}
                </p>
              </Card>
            )}

            {/* Recent Projects */}
            {profile.recentProjects && profile.recentProjects.length > 0 && (
              <Card className="mb-8">
                <h2 className={`${designSystem.heading.h2} mb-4`}>Projetos Recentes</h2>
                <div className="space-y-4">
                  {profile.recentProjects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{project.name}</h3>
                        <Badge 
                          variant={project.status === 'active' ? 'success' : 'secondary'} 
                          size="sm"
                        >
                          {getProjectStatusText(project.status)}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">{project.description}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                          {project.sdgs.slice(0, 3).map((sdg) => (
                            <SDGBadge key={sdg} sdg={parseInt(sdg)} size="sm" />
                          ))}
                          {project.sdgs.length > 3 && (
                            <span className="text-sm text-gray-500">+{project.sdgs.length - 3}</span>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">
                            {formatCurrency(project.currentFunding)} / {formatCurrency(project.targetAmount)}
                          </p>
                          <p className="text-xs text-gray-400">
                            {formatDate(project.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </>
        )}

        {/* Investor-specific sections */}
        {profile.type === 'investor' && (
          <>
            {/* Recent Investments */}
            {profile.recentInvestments && profile.recentInvestments.length > 0 && (
              <Card className="mb-8">
                <h2 className={`${designSystem.heading.h2} mb-4`}>Investimentos Recentes</h2>
                <div className="space-y-4">
                  {profile.recentInvestments.map((investment) => (
                    <div key={investment.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{investment.projectName}</h3>
                          {investment.project?.companyName && (
                            <p className="text-sm text-gray-600">por {investment.project.companyName}</p>
                          )}
                        </div>
                        <Badge 
                          variant={investment.status === 'active' ? 'success' : 'secondary'} 
                          size="sm"
                        >
                          {getProjectStatusText(investment.status)}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                          {investment.project?.sdgs?.slice(0, 3).map((sdg) => (
                            <SDGBadge key={sdg} sdg={parseInt(sdg)} size="sm" />
                          ))}
                          {investment.project?.sdgs && investment.project.sdgs.length > 3 && (
                            <span className="text-sm text-gray-500">+{investment.project.sdgs.length - 3}</span>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">
                            {formatCurrency(investment.amount)}
                          </p>
                          <p className="text-sm text-gray-500">
                            Retorno: {investment.returnRate.toFixed(1)}%
                          </p>
                          <p className="text-xs text-gray-400">
                            {formatDate(investment.investedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </>
        )}

        {/* Additional Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Company Details */}
          <Card>
            <h2 className={`${designSystem.heading.h2} mb-4`}>Informações da Empresa</h2>
            <div className="space-y-3">
              {profile.category && (
                <div>
                  <span className="font-medium">Categoria:</span>
                  <span className="ml-2">{getCategoryText(profile.category)}</span>
                </div>
              )}
              {profile.region && (
                <div>
                  <span className="font-medium">Região de Atuação:</span>
                  <span className="ml-2">{profile.region}</span>
                </div>
              )}
              {profile.beneficiaries && (
                <div>
                  <span className="font-medium">Beneficiários:</span>
                  <span className="ml-2">{profile.beneficiaries}</span>
                </div>
              )}
              {profile.legalStructure && (
                <div>
                  <span className="font-medium">Estrutura Legal:</span>
                  <span className="ml-2">{profile.legalStructure}</span>
                </div>
              )}
              {profile.country && (
                <div>
                  <span className="font-medium">País:</span>
                  <span className="ml-2">{profile.country}</span>
                </div>
              )}
            </div>
          </Card>

          {/* Contact Information */}
          <Card>
            <h2 className={`${designSystem.heading.h2} mb-4`}>Contato</h2>
            <div className="space-y-3">
              {profile.website && (
                <div>
                  <span className="font-medium">Website:</span>
                  <a 
                    href={profile.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="ml-2 text-primary-600 hover:text-primary-800 underline"
                  >
                    {profile.website}
                  </a>
                </div>
              )}
              <div>
                <span className="font-medium">Localização:</span>
                <span className="ml-2">
                  {profile.city}{profile.city && profile.state && ', '}{profile.state}
                  {(profile.city || profile.state) && profile.country && ', '}{profile.country}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </PageLayout>
    </Layout>
  );
}; 