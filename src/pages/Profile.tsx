import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { PageLayout } from '../components/ui/PageLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { Alert } from '../components/ui/Alert';
import { designSystem } from '../styles/components';
import { tokenManager } from '../services/authApi';
import { api } from '../services/api';
import { API_CONFIG } from '../config/api';
import type { User } from '../interfaces/Auth';
import type { BeneficiaryCompany, InvestorCompany, AnyCompany } from '../interfaces/Company';

interface ProfileData {
  user: User;
  company?: AnyCompany;
}

export const Profile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Partial<AnyCompany>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      setError(null);

      const user = tokenManager.getUserData();
      if (!user) {
        navigate('/login');
        return;
      }

      let company: AnyCompany | undefined;
      
      // Load company data if user is associated with a company
      if (user.companyId && (user.role === 'company' || user.role === 'investor_company')) {
        try {
          let endpoint: string;
          if (user.role === 'company') {
            endpoint = API_CONFIG.endpoints.beneficiaryCompanies.details(user.companyId);
          } else {
            endpoint = API_CONFIG.endpoints.investorCompanies.details(user.companyId);
          }
          const response = await api.get<AnyCompany>(endpoint);
          company = response.data;
        } catch (companyError) {
          console.warn('Could not load company data:', companyError);
        }
      }

      setProfileData({ user, company });
      
      // Initialize edit data with current company data
      if (company) {
        setEditData(company);
      }
    } catch (err) {
      console.error('Error loading profile data:', err);
      setError('Erro ao carregar dados do perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveChanges = async () => {
    if (!profileData?.company || !editData) return;
    
    try {
      setIsSaving(true);
      setError(null);

      // Determine the correct endpoint based on company type
      let endpoint: string;
      if (profileData.company.type === 'beneficiary') {
        endpoint = API_CONFIG.endpoints.beneficiaryCompanies.details(profileData.company.id);
      } else {
        endpoint = API_CONFIG.endpoints.investorCompanies.details(profileData.company.id);
      }
      
      const response = await api.put<AnyCompany>(endpoint, editData);
      
      // Update local state with saved data
      setProfileData(prev => prev ? { 
        ...prev, 
        company: response.data 
      } : null);
      
      setIsEditing(false);
      
      // Note: Company data in localStorage will be updated on next login
      
    } catch (err) {
      console.error('Error saving profile changes:', err);
      setError('Erro ao salvar alterações do perfil');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData(profileData?.company || {});
  };

  const handleInputChange = (field: string, value: string | number) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const getRoleDisplayName = (role: string) => {
    const roleConfigs = {
      admin: 'Administrador',
      company: 'Empresa Beneficiária',
      investor_company: 'Empresa Investidora',
      super_admin: 'Super Administrador'
    };
    return roleConfigs[role as keyof typeof roleConfigs] || role;
  };

  const getVerificationStatusBadge = (status: string) => {
    const statusConfig: Record<string, { variant: 'success' | 'warning' | 'error', text: string }> = {
      verified: { variant: 'success', text: 'Verificado' },
      pending: { variant: 'warning', text: 'Pendente' },
      rejected: { variant: 'error', text: 'Rejeitado' }
    };
    
    const config = statusConfig[status] || { variant: 'warning', text: status };
    return <Badge variant={config.variant}>{config.text}</Badge>;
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

  if (error || !profileData) {
    return (
      <Layout>
        <PageLayout title="Perfil do Usuário">
          <Alert variant="error" title="Erro">
            {error || 'Não foi possível carregar os dados do perfil'}
          </Alert>
        </PageLayout>
      </Layout>
    );
  }

  const { user, company } = profileData;

  // Navigation actions for the header
  const navigationActions = [
    {
      label: 'Configurações',
      onClick: () => navigate('/settings'),
      variant: 'outline' as const,
    },
  ];

  // Add dashboard action based on user role
  if (user.role === 'company') {
    navigationActions.push({
      label: 'Dashboard',
      onClick: () => navigate('/beneficiary/dashboard'),
      variant: 'outline' as const,
    });
  } else if (user.role === 'investor_company') {
    navigationActions.push({
      label: 'Dashboard',
      onClick: () => navigate('/investor/dashboard'),
      variant: 'outline' as const,
    });
  }

  return (
    <Layout>
      <PageLayout
        title="Meu Perfil"
        subtitle="Gerencie suas informações pessoais e da empresa"
      >
        {/* Navigation Header */}
        <NavigationHeader
          showBack={true}
          actions={navigationActions}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Information Card */}
          <div className="lg:col-span-1">
            <Card size="lg">
              <div className="text-center">
                {/* Profile Image */}
                <div className="relative mx-auto w-24 h-24 mb-4">
                  {user.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt={`Foto de ${user.name}`}
                      className="w-24 h-24 rounded-full object-cover border-4 border-primary-200"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center border-4 border-primary-200">
                      <span className="text-2xl font-bold text-primary-600">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                {/* User Details */}
                <h2 className={designSystem.heading.h3}>{user.name}</h2>
                <p className={designSystem.heading.body}>{user.email}</p>
                
                <div className="mt-4 space-y-2">
                  <Badge variant="primary">{getRoleDisplayName(user.role)}</Badge>
                  {user.isVerified && (
                    <div>
                      <Badge variant="success">Conta Verificada</Badge>
                    </div>
                  )}
                </div>

                {/* Account Stats */}
                <div className="mt-6 pt-6 border-t border-primary-200">
                  <div className="text-center">
                    <div>
                      <div className={designSystem.dashboard.statValue}>
                        {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                      <div className={designSystem.dashboard.statLabel}>
                        Membro desde
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Company Information Card */}
          <div className="lg:col-span-2">
            {company ? (
              <Card size="lg">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className={designSystem.heading.h3}>Informações da Empresa</h3>
                    <p className={designSystem.heading.body}>
                      {company.type === 'beneficiary' ? 'Empresa Beneficiária' : 'Empresa Investidora'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!isEditing ? (
                      <Button
                        variant="secondary"
                        onClick={() => setIsEditing(true)}
                      >
                        Editar
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          onClick={handleCancelEdit}
                          disabled={isSaving}
                        >
                          Cancelar
                        </Button>
                        <Button
                          variant="primary"
                          onClick={handleSaveChanges}
                          disabled={isSaving}
                        >
                          {isSaving ? 'Salvando...' : 'Salvar'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {error && (
                  <Alert variant="error" title="Erro" className="mb-6">
                    {error}
                  </Alert>
                )}

                <div className="space-y-6">
                  {/* Basic Company Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Nome da Empresa
                      </label>
                      {isEditing ? (
                        <Input
                          value={editData.name || ''}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Nome da empresa"
                        />
                      ) : (
                        <p className={designSystem.heading.body}>{company.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        CNPJ
                      </label>
                      <p className={designSystem.heading.body}>{company.cnpj}</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Website
                      </label>
                      {isEditing ? (
                        <Input
                          value={editData.website || ''}
                          onChange={(e) => handleInputChange('website', e.target.value)}
                          placeholder="https://exemplo.com"
                        />
                      ) : (
                        <p className={designSystem.heading.body}>
                          {company.website || 'Não informado'}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Data de Fundação
                      </label>
                      <p className={designSystem.heading.body}>
                        {new Date(company.foundedAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Descrição
                    </label>
                    {isEditing ? (
                      <Textarea
                        value={editData.description || ''}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Descrição da empresa..."
                        rows={4}
                      />
                    ) : (
                      <p className={designSystem.heading.body}>
                        {company.description || 'Nenhuma descrição fornecida'}
                      </p>
                    )}
                  </div>

                  {/* Role-specific information */}
                  {company.type === 'beneficiary' && (
                    <div className="pt-6 border-t border-primary-200">
                      <h4 className={designSystem.heading.h4 + ' mb-4'}>
                        Informações Específicas - Empresa Beneficiária
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">
                            Categoria
                          </label>
                          <p className={designSystem.heading.body}>
                            {(company as BeneficiaryCompany).category || 'Não informado'}
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">
                            Status de Verificação
                          </label>
                          {getVerificationStatusBadge((company as BeneficiaryCompany).verificationStatus)}
                        </div>
                      </div>
                    </div>
                  )}

                  {company.type === 'investor' && (
                    <div className="pt-6 border-t border-primary-200">
                      <h4 className={designSystem.heading.h4 + ' mb-4'}>
                        Informações Específicas - Empresa Investidora
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">
                            Total Investido
                          </label>
                          <p className={designSystem.heading.body}>
                            R$ {((company as InvestorCompany).totalInvested || 0).toLocaleString('pt-BR')}
                          </p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-secondary-700 mb-2">
                            Investimentos Ativos
                          </label>
                          <p className={designSystem.heading.body}>
                            {(company as InvestorCompany).activeInvestments || 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ) : (
              <Card size="lg">
                <div className="text-center py-12">
                  <h3 className={designSystem.heading.h3}>Nenhuma empresa associada</h3>
                  <p className={designSystem.heading.body + ' mt-2'}>
                    {user.role === 'admin' || user.role === 'super_admin'
                      ? 'Usuários administrativos não possuem empresa associada.'
                      : 'Você ainda não possui uma empresa associada ao seu perfil.'}
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Privacy & Consent Section */}
        <div className="mt-8">
          <Card size="lg">
            <h3 className={designSystem.heading.h3 + ' mb-6'}>Privacidade e Consentimentos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-secondary-700">
                    Termos de Uso
                  </span>
                  <Badge variant={user.termsAccepted ? 'success' : 'error'}>
                    {user.termsAccepted ? 'Aceito' : 'Não aceito'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-secondary-700">
                    Política de Privacidade
                  </span>
                  <Badge variant={user.privacyPolicyAccepted ? 'success' : 'error'}>
                    {user.privacyPolicyAccepted ? 'Aceito' : 'Não aceito'}
                  </Badge>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-secondary-700">
                    Processamento de Dados
                  </span>
                  <Badge variant={user.dataProcessingConsent ? 'success' : 'error'}>
                    {user.dataProcessingConsent ? 'Permitido' : 'Não permitido'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-secondary-700">
                    Marketing
                  </span>
                  <Badge variant={user.marketingConsent ? 'success' : 'error'}>
                    {user.marketingConsent ? 'Permitido' : 'Não permitido'}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </PageLayout>
    </Layout>
  );
}; 