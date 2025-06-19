import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Card } from '../components/ui/Card';
import { PageLayout } from '../components/ui/PageLayout';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SearchBar } from '../components/common/SearchBar';
import { companiesApi, investorCompaniesApi } from '../services/api';
import { designSystem } from '../styles/components';
import { messages } from '../i18n/messages';
import { 
  BuildingOfficeIcon, 
  GlobeAltIcon, 
  MapPinIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import { NavigationHeader } from '../components/common/NavigationHeader';

interface CompanyListing {
  id: number;
  type: 'beneficiary' | 'investor';
  name: string;
  description?: string;
  website?: string;
  foundedAt?: string;
  sector?: string;
  city?: string;
  state?: string;
  country?: string;
  // Beneficiary-specific
  category?: string;
  verificationStatus?: string;
  // Investor-specific
  complianceStatus?: string;
}

export const CompaniesDirectory = () => {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState<CompanyListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'beneficiary' | 'investor'>('all');

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        
        // Fetch both beneficiary and investor companies
        const [beneficiaryCompanies, investorCompanies] = await Promise.all([
          companiesApi.getAll(),
          investorCompaniesApi.getAll()
        ]);

        const allCompanies: CompanyListing[] = [
          ...beneficiaryCompanies.map(company => ({
            id: company.id,
            type: 'beneficiary' as const,
            name: company.name,
            description: company.description,
            website: company.website,
            foundedAt: company.foundedAt,
            sector: company.sector || '',
            city: company.city || '',
            state: company.state,
            country: company.country,
            category: company.category,
            verificationStatus: company.verificationStatus,
          })),
          ...investorCompanies.map(company => ({
            id: company.id,
            type: 'investor' as const,
            name: company.name,
            description: company.description,
            website: company.website,
            foundedAt: company.foundedAt,
            sector: company.sector || '',
            city: company.city || '',
            state: company.state,
            country: company.country,
            complianceStatus: company.complianceStatus,
          }))
        ];

        setCompanies(allCompanies);
        setError(null);
      } catch (err) {
        console.error('Error fetching companies:', err);
        setError('Erro ao carregar empresas');
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (company.description && company.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = selectedType === 'all' || company.type === selectedType;

    return matchesSearch && matchesType;
  });

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('pt-BR');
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

  if (error) {
    return (
      <Layout>
        <PageLayout title="Diretório de Empresas">
          <div className="text-center py-12">
            <p className={designSystem.heading.h3}>{error}</p>
          </div>
        </PageLayout>
      </Layout>
    );
  }

  // Navigation actions for the header
  const navigationActions = [
    {
      label: 'Ver Projetos',
      onClick: () => navigate('/projects'),
      variant: 'outline' as const,
    },
  ];

  return (
    <Layout>
      <PageLayout
        title="Diretório de Empresas"
        subtitle="Descubra organizações beneficiárias e empresas investidoras em nossa plataforma"
      >
        {/* Navigation Header */}
        <NavigationHeader
          showBack={true}
          actions={navigationActions}
        />

        {/* Search and Filter Header */}
        <div className="mb-8">
          <Card>
            <div className="space-y-4">
              <div className="w-full max-w-md">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder="Buscar empresas..."
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedType('all')}
                  className={selectedType === 'all' ? designSystem.button.primary : designSystem.button.secondary}
                >
                  Todas
                </button>
                <button
                  onClick={() => setSelectedType('beneficiary')}
                  className={selectedType === 'beneficiary' ? designSystem.button.primary : designSystem.button.secondary}
                >
                  Organizações Beneficiárias
                </button>
                <button
                  onClick={() => setSelectedType('investor')}
                  className={selectedType === 'investor' ? designSystem.button.primary : designSystem.button.secondary}
                >
                  Empresas Investidoras
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length === 0 ? (
          <div className="text-center py-12">
            <div className={designSystem.empty}>
              <BuildingOfficeIcon className="mx-auto h-16 w-16 text-primary-900/40 mb-4" />
              <p className="text-primary-900/70 text-lg font-medium mb-2">Nenhuma empresa encontrada</p>
              <p className="text-primary-900/50 text-sm">Tente ajustar os filtros de busca</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map(company => (
              <Link 
                key={`${company.type}-${company.id}`} 
                to={`/companies/${company.type}/${company.id}`}
                className="block"
              >
                <Card interactive className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <BuildingOfficeIcon className="h-8 w-8 text-primary-600" />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                          {company.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {company.type === 'beneficiary' ? 'Organização Beneficiária' : 'Empresa Investidora'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {company.type === 'beneficiary' && company.verificationStatus && 
                      getVerificationBadge(company.verificationStatus)
                    }
                    {company.type === 'investor' && company.complianceStatus && 
                      getComplianceBadge(company.complianceStatus)
                    }
                    {company.sector && (
                      <Badge variant="secondary" size="sm">{getSectorText(company.sector)}</Badge>
                    )}
                    {company.category && (
                      <Badge variant="secondary" size="sm">{getCategoryText(company.category)}</Badge>
                    )}
                  </div>

                  {company.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {company.description}
                    </p>
                  )}

                  <div className="space-y-2 text-sm text-gray-500">
                    {(company.city || company.state) && (
                      <div className="flex items-center gap-2">
                        <MapPinIcon className="h-4 w-4" />
                        <span>{company.city}{company.city && company.state && ', '}{company.state}</span>
                      </div>
                    )}
                    {company.foundedAt && (
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>Fundada em {formatDate(company.foundedAt)}</span>
                      </div>
                    )}
                    {company.website && (
                      <div className="flex items-center gap-2">
                        <GlobeAltIcon className="h-4 w-4" />
                        <span className="truncate">{company.website}</span>
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </PageLayout>
    </Layout>
  );
}; 