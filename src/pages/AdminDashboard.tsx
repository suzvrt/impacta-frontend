import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ActionMenu, Checkbox, DashboardStatsGrid, TabNavigation, ValidatedInput, ValidatedSelect, useToastContext } from '../components/ui';
import { DashboardPageLayout } from '../components/layout';
import { designSystem } from '../styles/components';
import { api } from '../services/api';
import { API_CONFIG } from '../config/api';
import { tokenManager } from '../services/authApi';
import { Portal } from '../components/common';
import { useAdminFormValidation } from '../hooks/useAdminFormValidation';
import { CheckCircleIcon, XCircleIcon, UserPlusIcon, ArrowPathIcon, PlusIcon, PencilIcon, TrashIcon, MagnifyingGlassIcon, UsersIcon, BuildingOfficeIcon, DocumentTextIcon, ChevronDownIcon, EyeIcon } from '@heroicons/react/24/outline';

type TabKey = 'users' | 'companies' | 'projects';

interface NewAdminForm {
  name: string;
  email: string;
  role: 'admin' | 'super_admin';
}

interface AdminCompany {
  id: number;
  name: string;
  cnpj: string;
  type: 'beneficiary' | 'investor';
  description?: string;
  foundedAt: string;
  website?: string;
  sector?: string;
  phone?: string;
  companyEmail?: string;
  city?: string;
  state?: string;
  country?: string;
  complianceStatus?: string;
  requiresModeration: boolean;
  createdAt: string;
  updatedAt: string;
  hasUser: boolean;
  userId?: number;
  userEmail?: string;
  userName?: string;
  userRole?: string;
  userIsActive?: boolean;
  beneficiaryDetails?: {
    category?: string;
    verificationStatus?: string;
    region?: string;
    beneficiaries?: number;
    primarySdg?: number;
    secondarySdgs?: number[];
  };
  investorDetails?: {
    totalInvested?: number;
    activeInvestments?: number;
    portfolioSize?: number;
    minimumDonationAmount?: number;
    maximumDonationAmount?: number;
    annualDonationBudget?: number;
  };
}

interface AdminProject {
  id: number;
  name: string;
  summary: string;
  status: string;
  totalAmountRequested: number;
  createdAt: string;
  updatedAt: string;
  company: {
    id: number;
    name: string;
    cnpj: string;
  };
}

interface ProjectsResponse {
  projects: AdminProject[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface CompanyFormData {
  name: string;
  cnpj: string;
  description: string;
  foundedAt: string;
  website?: string;
  type: 'beneficiary' | 'investor';
  legalStructure?: string;
  sector?: string;
  phone?: string;
  companyEmail?: string;
  zipCode?: string;
  streetAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  complianceStatus?: string;
  requiresModeration?: boolean;
  // Beneficiary fields
  category: string;
  region?: string;
  beneficiaries?: number;
  impactDescription?: string;
  primarySdg?: number;
  secondarySdgs?: number[];
  // Investor fields
  donationAreas?: string[];
  preferredRegions?: string[];
  preferredStates?: string[];
  preferredSdgs?: number[];
  preferredSectors?: string[];
  minimumDonationAmount?: number;
  maximumDonationAmount?: number;
  annualDonationBudget?: number;
  donationFrequency?: string;
  isPublicProfile?: boolean;
  profileVisibility?: string;
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const toast = useToastContext();
  const [activeTab, setActiveTab] = useState<TabKey>('users');

  const [newAdminOpen, setNewAdminOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState<NewAdminForm>({ name: '', email: '', role: 'admin' });
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [errorUsers, setErrorUsers] = useState<string | null>(null);

  // Validation hooks
  const companyValidation = useAdminFormValidation({ validateOnBlur: true, validateOnChange: false });
  const userValidation = useAdminFormValidation({ validateOnBlur: true, validateOnChange: false });

  // Company management states
  const [adminCompanies, setAdminCompanies] = useState<AdminCompany[]>([]);
  const [loadingAdminCompanies, setLoadingAdminCompanies] = useState(false);
  const [errorAdminCompanies, setErrorAdminCompanies] = useState<string | null>(null);
  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<AdminCompany | null>(null);
  const [companyForm, setCompanyForm] = useState<CompanyFormData>({
    name: '',
    cnpj: '',
    description: '',
    foundedAt: '',
    type: 'beneficiary',
    category: 'ngo', // Default category for beneficiary companies
    requiresModeration: true,
  });
  const [savingCompany, setSavingCompany] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'beneficiary' | 'investor'>('all');
  const [filterHasUser, setFilterHasUser] = useState<'all' | 'with_user' | 'without_user'>('all');
  const [filterComplianceStatus, setFilterComplianceStatus] = useState<'all' | 'pending' | 'verified' | 'rejected'>('all');
  
  // Company approval/rejection states
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<AdminCompany | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [processingApproval, setProcessingApproval] = useState(false);
  
  // User filtering states
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userFilterRole, setUserFilterRole] = useState<'all' | 'admin' | 'super_admin' | 'company' | 'investor_company'>('all');
  const [userFilterStatus, setUserFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  
  // Projects filtering states
  const [projectSearchTerm, setProjectSearchTerm] = useState('');
  const [projectFilterStatus, setProjectFilterStatus] = useState<'all' | 'draft' | 'submitted' | 'under_review' | 'approved' | 'active' | 'completed' | 'rejected' | 'suspended'>('all');
  
  // Projects data states
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [errorProjects, setErrorProjects] = useState<string | null>(null);
  const [projectsPage, setProjectsPage] = useState(1);
  const [projectsTotal, setProjectsTotal] = useState(0);
  const [projectsTotalPages, setProjectsTotalPages] = useState(0);
  const projectsLimit = 20;

  const isAdmin = useMemo(() => {
    const u = tokenManager.getUserData();
    return u?.role === 'admin' || u?.role === 'super_admin';
  }, []);

  useEffect(() => {
    // Remove the automatic redirect - let AdminOnlyRoute handle permissions
    // The AdminOnlyRoute component already handles access control properly
  }, []);


  const loadAdminCompanies = async () => {
    setLoadingAdminCompanies(true);
    setErrorAdminCompanies(null);
    try {
      const res = await api.get<AdminCompany[]>(`${API_CONFIG.baseURL}/admin/companies`);
      setAdminCompanies(res.data);
    } catch (e) {
      setErrorAdminCompanies('Falha ao carregar empresas');
    } finally {
      setLoadingAdminCompanies(false);
    }
  };

  const loadUsers = async () => {
    setLoadingUsers(true);
    setErrorUsers(null);
    try {
      const res = await api.get<any[]>(`${API_CONFIG.baseURL}/admin/users`);
      const data = Array.isArray(res.data) ? res.data : [];
      setUsers(data);
    } catch (e) {
      setErrorUsers('Falha ao carregar usuários');
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadProjects = async () => {
    setLoadingProjects(true);
    setErrorProjects(null);
    try {
      const params = new URLSearchParams({
        page: projectsPage.toString(),
        limit: projectsLimit.toString(),
      });

      if (projectSearchTerm) {
        params.append('search', projectSearchTerm);
      }

      if (projectFilterStatus && projectFilterStatus !== 'all') {
        params.append('status', projectFilterStatus);
      }

      const res = await api.get<ProjectsResponse>(`${API_CONFIG.baseURL}/admin/projects?${params.toString()}`);
      setProjects(res.data.projects);
      setProjectsTotal(res.data.total);
      setProjectsTotalPages(res.data.totalPages);
    } catch (e) {
      setErrorProjects('Falha ao carregar projetos');
      setProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    void loadUsers();
    void loadAdminCompanies();
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    if (activeTab === 'projects') {
      void loadProjects();
    }
  }, [isAdmin, activeTab, projectsPage, projectSearchTerm, projectFilterStatus]);

  // Prevent body scroll when modals are open
  useEffect(() => {
    if (newAdminOpen || companyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [newAdminOpen, companyModalOpen]);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validation = userValidation.validateForm(newAdmin, 'user');
    if (!validation.isValid) {
      // Mark all fields as touched to show errors
      Object.keys(newAdmin).forEach(field => {
        userValidation.markFieldAsTouched(field);
      });
      toast.warning('Formulário Inválido', 'Por favor, corrija os erros no formulário antes de continuar.');
      return;
    }
    
    setCreatingAdmin(true);
    try {
      await api.post(`${API_CONFIG.baseURL}/admin/users/invite`, { name: newAdmin.name, email: newAdmin.email, role: newAdmin.role });
      setNewAdmin({ name: '', email: '', role: 'admin' });
      userValidation.clearAllErrors();
      setNewAdminOpen(false);
      toast.success('Administrador Criado', 'O convite foi enviado com sucesso para o e-mail informado.');
      await loadUsers();
    } catch (err) {
      toast.error('Erro ao Criar Administrador', 'Não foi possível criar o administrador. Tente novamente.');
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleUserRoleChange = async (userId: number, role: 'admin' | 'super_admin' | 'company' | 'investor_company') => {
    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/users/${userId}/role`, { role });
      toast.success('Papel Atualizado', 'O papel do usuário foi atualizado com sucesso.');
      await loadUsers();
    } catch {
      toast.error('Erro ao Atualizar Papel', 'Não foi possível atualizar o papel do usuário.');
    }
  };

  const handleUserStatusToggle = async (userId: number, isActive: boolean) => {
    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/users/${userId}/status`, { isActive: !isActive });
      toast.success('Status Atualizado', `Usuário ${!isActive ? 'ativado' : 'desativado'} com sucesso.`);
      await loadUsers();
    } catch {
      toast.error('Erro ao Atualizar Status', 'Não foi possível atualizar o status do usuário.');
    }
  };


  // ============================================================================
  // COMPANY MANAGEMENT FUNCTIONS
  // ============================================================================

  const handleCreateCompany = () => {
    setEditingCompany(null);
    setCompanyForm({
      name: '',
      cnpj: '',
      description: '',
      foundedAt: '',
      type: 'beneficiary',
      category: 'ngo',
      requiresModeration: true,
    });
    companyValidation.clearAllErrors();
    setCompanyModalOpen(true);
  };

  const handleEditCompany = (company: AdminCompany) => {
    setEditingCompany(company);
    setCompanyForm({
      name: company.name,
      cnpj: company.cnpj,
      description: company.description || '',
      foundedAt: company.foundedAt,
      website: company.website,
      type: company.type,
      legalStructure: '',
      sector: company.sector,
      phone: company.phone || '',
      companyEmail: company.companyEmail || '',
      zipCode: '',
      streetAddress: '',
      city: company.city,
      state: company.state,
      country: company.country,
      complianceStatus: company.complianceStatus,
      requiresModeration: company.requiresModeration,
      // Beneficiary fields
      category: company.beneficiaryDetails?.category || 'ngo',
      region: company.beneficiaryDetails?.region,
      beneficiaries: company.beneficiaryDetails?.beneficiaries,
      impactDescription: '',
      primarySdg: company.beneficiaryDetails?.primarySdg,
      secondarySdgs: company.beneficiaryDetails?.secondarySdgs || [],
      // Investor fields
      donationAreas: company.investorDetails ? [] : undefined,
      preferredRegions: company.investorDetails ? [] : undefined,
      preferredStates: company.investorDetails ? [] : undefined,
      preferredSdgs: company.investorDetails ? [] : undefined,
      preferredSectors: company.investorDetails ? [] : undefined,
      minimumDonationAmount: company.investorDetails?.minimumDonationAmount,
      maximumDonationAmount: company.investorDetails?.maximumDonationAmount,
      annualDonationBudget: company.investorDetails?.annualDonationBudget,
      donationFrequency: '',
      isPublicProfile: true,
      profileVisibility: 'public',
    });
    companyValidation.clearAllErrors();
    setCompanyModalOpen(true);
  };

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validation = companyValidation.validateForm(companyForm, 'company');
    if (!validation.isValid) {
      // Mark all fields as touched to show errors
      Object.keys(companyForm).forEach(field => {
        companyValidation.markFieldAsTouched(field);
      });
      toast.warning('Formulário Inválido', 'Por favor, corrija os erros no formulário antes de salvar.');
      return;
    }
    
    // Additional validation for beneficiary companies
    if (companyForm.type === 'beneficiary') {
      if (!companyForm.category) {
        companyValidation.markFieldAsTouched('category');
        toast.warning('Campo Obrigatório', 'Categoria é obrigatória para empresas beneficiárias.');
        return;
      }
      if (!companyForm.primarySdg) {
        companyValidation.markFieldAsTouched('primarySdg');
        toast.warning('Campo Obrigatório', 'ODS principal é obrigatório para empresas beneficiárias.');
        return;
      }
    }

    // Sanitize payload: remove empty strings and undefined values
    const sanitizePayload = (data: CompanyFormData) => {
      const cleaned: any = {};
      
      Object.entries(data).forEach(([key, value]) => {
        // Skip undefined values
        if (value === undefined) return;
        
        // Convert empty strings to undefined (will be omitted)
        if (value === '') return;
        
        // Keep empty arrays for secondarySdgs (it's valid to have no secondary SDGs)
        // But skip empty arrays for other optional fields
        if (Array.isArray(value) && value.length === 0 && key !== 'secondarySdgs') return;
        
        // Keep the value
        cleaned[key] = value;
      });
      
      return cleaned;
    };

    setSavingCompany(true);
    try {
      console.log('[Frontend] CompanyForm BEFORE sanitize:', {
        type: companyForm.type,
        category: companyForm.category,
        primarySdg: companyForm.primarySdg,
        secondarySdgs: companyForm.secondarySdgs,
      });
      
      const payload = sanitizePayload(companyForm);
      
      console.log('[Frontend] Payload AFTER sanitize:', {
        type: payload.type,
        category: payload.category,
        primarySdg: payload.primarySdg,
        secondarySdgs: payload.secondarySdgs,
      });
      
      console.log('[Frontend] FULL payload being sent:', payload);
      
      if (editingCompany) {
        const response = await api.patch(`${API_CONFIG.baseURL}/admin/companies/${editingCompany.id}`, payload);
        console.log('[Frontend] Company updated:', response.data);
        toast.success('Empresa Atualizada', 'Os dados da empresa foram atualizados com sucesso.');
      } else {
        const response = await api.post(`${API_CONFIG.baseURL}/admin/companies`, payload);
        console.log('[Frontend] Company created:', response.data);
        toast.success('Empresa Criada', 'A empresa foi criada com sucesso no sistema.');
      }
      companyValidation.clearAllErrors();
      setCompanyModalOpen(false);
      await loadAdminCompanies();
    } catch (error: any) {
      console.error('[Frontend] Error saving company:', error);
      console.error('[Frontend] Error response:', error.response?.data);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao salvar empresa';
      toast.error('Erro ao Salvar Empresa', errorMessage);
    } finally {
      setSavingCompany(false);
    }
  };

  const handleDeleteCompany = async (company: AdminCompany) => {
    if (!confirm(`Tem certeza que deseja excluir a empresa "${company.name}"?`)) {
      return;
    }

    try {
      await api.delete(`${API_CONFIG.baseURL}/admin/companies/${company.id}`);
      toast.success('Empresa Excluída', 'A empresa foi excluída com sucesso do sistema.');
      await loadAdminCompanies();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao excluir empresa';
      toast.error('Erro ao Excluir Empresa', errorMessage);
    }
  };

  const handleApproveCompany = (company: AdminCompany) => {
    setSelectedCompany(company);
    setApprovalModalOpen(true);
  };

  const handleRejectCompany = (company: AdminCompany) => {
    setSelectedCompany(company);
    setRejectionReason('');
    setRejectionModalOpen(true);
  };

  const confirmApproveCompany = async () => {
    if (!selectedCompany) return;

    setProcessingApproval(true);
    try {
      console.log(`[Frontend] Approving company ID: ${selectedCompany.id}, Type: ${selectedCompany.type}`);
      
      let response;
      if (selectedCompany.type === 'beneficiary') {
        response = await api.patch(
          `${API_CONFIG.baseURL}/admin/companies/beneficiary/${selectedCompany.id}/verification`,
          { status: 'verified' }
        );
      } else {
        response = await api.patch(
          `${API_CONFIG.baseURL}/admin/companies/${selectedCompany.id}/compliance/status`,
          { status: 'verified' }
        );
      }
      
      console.log('[Frontend] Approval response:', response.data);
      
      // Check if a beneficiary record was created with default values
      const responseData = response.data as any;
      if (responseData.created && responseData.warning) {
        toast.warning(
          'Empresa Aprovada com Ressalvas', 
          `${responseData.warning} A empresa foi aprovada, mas recomenda-se editar os dados.`
        );
      } else {
        toast.success('Empresa Aprovada', `A empresa "${selectedCompany.name}" foi aprovada com sucesso!`);
      }
      
      setApprovalModalOpen(false);
      setSelectedCompany(null);
      await loadAdminCompanies();
    } catch (error: any) {
      console.error('[Frontend] Error approving company:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao aprovar empresa';
      toast.error('Erro ao Aprovar Empresa', errorMessage);
    } finally {
      setProcessingApproval(false);
    }
  };

  const confirmRejectCompany = async () => {
    if (!selectedCompany) return;

    if (!rejectionReason.trim()) {
      toast.warning('Motivo Obrigatório', 'Por favor, informe o motivo da rejeição.');
      return;
    }

    setProcessingApproval(true);
    try {
      console.log(`[Frontend] Rejecting company ID: ${selectedCompany.id}, Type: ${selectedCompany.type}`);
      
      let response;
      if (selectedCompany.type === 'beneficiary') {
        response = await api.patch(
          `${API_CONFIG.baseURL}/admin/companies/beneficiary/${selectedCompany.id}/verification`,
          { status: 'rejected' }
        );
      } else {
        response = await api.patch(
          `${API_CONFIG.baseURL}/admin/companies/${selectedCompany.id}/compliance/status`,
          { status: 'rejected' }
        );
      }
      
      console.log('[Frontend] Rejection response:', response.data);
      
      toast.info('Empresa Rejeitada', `A empresa "${selectedCompany.name}" foi rejeitada.`);
      setRejectionModalOpen(false);
      setSelectedCompany(null);
      setRejectionReason('');
      await loadAdminCompanies();
    } catch (error: any) {
      console.error('[Frontend] Error rejecting company:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao rejeitar empresa';
      toast.error('Erro ao Rejeitar Empresa', errorMessage);
    } finally {
      setProcessingApproval(false);
    }
  };

  const filteredCompanies = useMemo(() => {
    let filtered = adminCompanies;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company.cnpj.includes(searchTerm) ||
        company.sector?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(company => company.type === filterType);
    }

    // Filter by user status
    if (filterHasUser === 'with_user') {
      filtered = filtered.filter(company => company.hasUser);
    } else if (filterHasUser === 'without_user') {
      filtered = filtered.filter(company => !company.hasUser);
    }

    // Filter by compliance/verification status
    if (filterComplianceStatus !== 'all') {
      filtered = filtered.filter(company => {
        const status = company.type === 'beneficiary' 
          ? company.beneficiaryDetails?.verificationStatus 
          : company.complianceStatus;
        return status === filterComplianceStatus;
      });
    }

    return filtered;
  }, [adminCompanies, searchTerm, filterType, filterHasUser, filterComplianceStatus]);

  const filteredUsers = useMemo(() => {
    let filtered = users;

    // Filter by search term
    if (userSearchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(userSearchTerm.toLowerCase())
      );
    }

    // Filter by role
    if (userFilterRole !== 'all') {
      filtered = filtered.filter(user => user.role === userFilterRole);
    }

    // Filter by status
    if (userFilterStatus === 'active') {
      filtered = filtered.filter(user => user.isActive);
    } else if (userFilterStatus === 'inactive') {
      filtered = filtered.filter(user => !user.isActive);
    }

    return filtered;
  }, [users, userSearchTerm, userFilterRole, userFilterStatus]);

  // ============================================================================
  // PROJECT MANAGEMENT FUNCTIONS
  // ============================================================================

  const handleViewProject = (projectId: number) => {
    navigate(`/projects/${projectId}`);
  };

  const handleApproveProject = async (project: AdminProject) => {
    if (!confirm(`Tem certeza que deseja aprovar o projeto "${project.name}"?`)) {
      return;
    }

    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/projects/${project.id}/status`, { 
        status: 'approved' 
      });
      toast.success('Projeto Aprovado', `O projeto "${project.name}" foi aprovado com sucesso!`);
      await loadProjects();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao aprovar projeto';
      toast.error('Erro ao Aprovar Projeto', errorMessage);
    }
  };

  const handleRejectProject = async (project: AdminProject) => {
    const reason = prompt(`Por favor, informe o motivo da rejeição do projeto "${project.name}":`);
    if (!reason) {
      return;
    }

    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/projects/${project.id}/status`, { 
        status: 'rejected',
        reason 
      });
      toast.info('Projeto Rejeitado', `O projeto "${project.name}" foi rejeitado.`);
      await loadProjects();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao rejeitar projeto';
      toast.error('Erro ao Rejeitar Projeto', errorMessage);
    }
  };

  const handleDeleteProject = async (project: AdminProject) => {
    if (!confirm(`Tem certeza que deseja excluir o projeto "${project.name}"? Esta ação não pode ser desfeita.`)) {
      return;
    }

    try {
      await api.delete(`${API_CONFIG.baseURL}/admin/projects/${project.id}`);
      toast.success('Projeto Excluído', 'O projeto foi excluído com sucesso do sistema.');
      await loadProjects();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao excluir projeto';
      toast.error('Erro ao Excluir Projeto', errorMessage);
    }
  };


  const renderUsers = () => (
    <div className={designSystem.table.container}>
      {/* Search and Filters */}
      <div className="p-6 pb-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome ou e-mail..."
                value={userSearchTerm}
                onChange={(e) => setUserSearchTerm(e.target.value)}
                className={`${designSystem.input.base} pl-10 pr-4`}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={userFilterRole}
                onChange={(e) => setUserFilterRole(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todos os papéis</option>
                <option value="admin">Admin</option>
                <option value="super_admin">Super Admin</option>
                <option value="company">Beneficiário</option>
                <option value="investor_company">Investidor</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
            <div className="relative">
              <select
                value={userFilterStatus}
                onChange={(e) => setUserFilterStatus(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todos</option>
                <option value="active">Ativos</option>
                <option value="inactive">Inativos</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          {filteredUsers.length} usuário(s) encontrado(s)
        </div>
      </div>

      {/* Users Table */}
      {loadingUsers ? (
        <div className="flex items-center gap-2 text-navy-600 p-6"><ArrowPathIcon className="w-5 h-5 animate-spin" /> Carregando usuários...</div>
      ) : errorUsers ? (
        <div className="text-red-600 p-6">{errorUsers}</div>
      ) : (
        <table className={designSystem.table.table}>
            <thead className={designSystem.table.header}>
              <tr>
                <th className={designSystem.table.headerCell}>Nome</th>
                <th className={designSystem.table.headerCell}>E-mail</th>
                <th className={designSystem.table.headerCell}>Papel</th>
                <th className={designSystem.table.headerCell}>Status</th>
                <th className={designSystem.table.headerCell}>Último acesso</th>
                <th className={designSystem.table.headerCell}>Ações</th>
              </tr>
            </thead>
            <tbody className={designSystem.table.body}>
              {filteredUsers.map((u) => (
                <tr key={u.id} className={designSystem.table.row}>
                  <td className={designSystem.table.cell}>{u.name}</td>
                  <td className={designSystem.table.cell}>{u.email}</td>
                  <td className={designSystem.table.cell}>
                    <div className="relative inline-block">
                      <select
                        className="pl-3 pr-8 py-1.5 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
                        value={u.role}
                        onChange={(e) => handleUserRoleChange(u.id, e.target.value as any)}
                      >
                        <option value="admin">Admin</option>
                        <option value="super_admin">Super Admin</option>
                        <option value="company">Beneficiário</option>
                        <option value="investor_company">Investidor</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-2">
                        <ChevronDownIcon className="h-3 w-3 text-gray-400" aria-hidden="true" />
                      </div>
                    </div>
                  </td>
                  <td className={designSystem.table.cell}>
                    {u.isActive ? (
                      <span className="inline-flex items-center gap-1 text-green-700"><CheckCircleIcon className="w-4 h-4" /> Ativo</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-700"><XCircleIcon className="w-4 h-4" /> Inativo</span>
                    )}
                  </td>
                  <td className={designSystem.table.cell}>{u.lastLogin ? new Date(u.lastLogin).toLocaleString() : '-'}</td>
                  <td className={designSystem.table.cell}>
                    <ActionMenu
                      items={[
                        {
                          label: u.isActive ? 'Desativar' : 'Ativar',
                          icon: u.isActive ? (
                            <XCircleIcon className="w-4 h-4" />
                          ) : (
                            <CheckCircleIcon className="w-4 h-4" />
                          ),
                          onClick: () => handleUserStatusToggle(u.id, u.isActive),
                          variant: u.isActive ? 'danger' : 'default'
                        }
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      )}
    </div>
  );

  // Helper functions for translations
  const getCompanyTypeText = (type: string) => {
    switch (type) {
      case 'beneficiary':
        return 'Beneficiária';
      case 'investor':
        return 'Investidora';
      default:
        return type;
    }
  };

  const getProjectStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      'draft': 'Rascunho',
      'submitted': 'Submetido',
      'under_review': 'Em Revisão',
      'approved': 'Aprovado',
      'active': 'Ativo',
      'completed': 'Concluído',
      'rejected': 'Rejeitado',
      'suspended': 'Suspenso',
    };
    return statusMap[status] || status;
  };

  const getProjectStatusBadge = (status: string) => {
    const getStatusConfig = (status: string) => {
      switch (status) {
        case 'approved':
        case 'active':
          return {
            text: getProjectStatusText(status),
            bgColor: 'bg-green-100',
            textColor: 'text-green-800',
            icon: <CheckCircleIcon className="w-3 h-3" />
          };
        case 'completed':
          return {
            text: getProjectStatusText(status),
            bgColor: 'bg-blue-100',
            textColor: 'text-blue-800',
            icon: <CheckCircleIcon className="w-3 h-3" />
          };
        case 'draft':
          return {
            text: getProjectStatusText(status),
            bgColor: 'bg-gray-100',
            textColor: 'text-gray-800',
            icon: <PencilIcon className="w-3 h-3" />
          };
        case 'submitted':
        case 'under_review':
          return {
            text: getProjectStatusText(status),
            bgColor: 'bg-yellow-100',
            textColor: 'text-yellow-800',
            icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
          };
        case 'rejected':
        case 'suspended':
          return {
            text: getProjectStatusText(status),
            bgColor: 'bg-red-100',
            textColor: 'text-red-800',
            icon: <XCircleIcon className="w-3 h-3" />
          };
        default:
          return {
            text: status,
            bgColor: 'bg-gray-100',
            textColor: 'text-gray-800',
            icon: null
          };
      }
    };

    const config = getStatusConfig(status);
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor}`}>
        {config.icon}
        {config.text}
      </span>
    );
  };

  const getStatusBadge = (status: string, isBeneficiary: boolean) => {
    const getStatusConfig = (status: string) => {
      switch (status) {
        case 'verified':
        case 'approved':
          return {
            text: isBeneficiary ? 'Verificada' : 'Aprovada',
            bgColor: 'bg-green-100',
            textColor: 'text-green-800',
            icon: <CheckCircleIcon className="w-3 h-3" />
          };
        case 'pending':
          return {
            text: 'Pendente',
            bgColor: 'bg-yellow-100',
            textColor: 'text-yellow-800',
            icon: <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
          };
        case 'rejected':
          return {
            text: 'Rejeitada',
            bgColor: 'bg-red-100',
            textColor: 'text-red-800',
            icon: <XCircleIcon className="w-3 h-3" />
          };
        default:
          return {
            text: status,
            bgColor: 'bg-gray-100',
            textColor: 'text-gray-800',
            icon: null
          };
      }
    };

    const config = getStatusConfig(status);
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.textColor}`}>
        {config.icon}
        {config.text}
      </span>
    );
  };

  const renderCompanies = () => (
    <div className={designSystem.table.container}>
      {/* Search and Filters */}
      <div className="p-6 pb-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome, CNPJ ou setor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${designSystem.input.base} pl-10 pr-4`}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todos os tipos</option>
                <option value="beneficiary">Beneficiárias</option>
                <option value="investor">Investidoras</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
            <div className="relative">
              <select
                value={filterHasUser}
                onChange={(e) => setFilterHasUser(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todas</option>
                <option value="with_user">Com usuário</option>
                <option value="without_user">Sem usuário</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
            <div className="relative">
              <select
                value={filterComplianceStatus}
                onChange={(e) => setFilterComplianceStatus(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todos os status</option>
                <option value="pending">Pendente</option>
                <option value="verified">Aprovado</option>
                <option value="rejected">Rejeitado</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          {filteredCompanies.length} empresa(s) encontrada(s)
        </div>
      </div>

      {/* Companies Table */}
      {loadingAdminCompanies ? (
        <div className="flex items-center gap-2 text-navy-600 p-6">
          <ArrowPathIcon className="w-5 h-5 animate-spin" /> 
          Carregando empresas...
        </div>
      ) : errorAdminCompanies ? (
        <div className="text-red-600 p-6">{errorAdminCompanies}</div>
      ) : (
        <table className={designSystem.table.table}>
          <thead className={designSystem.table.header}>
            <tr>
              <th className={designSystem.table.headerCell}>Nome</th>
              <th className={designSystem.table.headerCell}>CNPJ</th>
              <th className={designSystem.table.headerCell}>Tipo</th>
              <th className={designSystem.table.headerCell}>Usuário</th>
              <th className={designSystem.table.headerCell}>Status</th>
              <th className={designSystem.table.headerCell}>Ações</th>
            </tr>
          </thead>
          <tbody className={designSystem.table.body}>
            {filteredCompanies.map((company) => (
              <tr key={company.id} className={designSystem.table.row}>
                <td className={designSystem.table.cell}>
                  <div>
                    <div className="font-medium">{company.name}</div>
                    {company.sector && (
                      <div className="text-sm text-gray-500">{company.sector}</div>
                    )}
                  </div>
                </td>
                <td className={designSystem.table.cell}>{company.cnpj}</td>
                <td className={designSystem.table.cell}>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    company.type === 'beneficiary' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {getCompanyTypeText(company.type)}
                  </span>
                </td>
                <td className={designSystem.table.cell}>
                  {company.hasUser ? (
                    <div className="flex items-center gap-1 text-green-700">
                      <CheckCircleIcon className="w-4 h-4" />
                      <span className="text-sm">{company.userName}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-gray-500">
                      <XCircleIcon className="w-4 h-4" />
                      <span className="text-sm">Sem usuário</span>
                    </div>
                  )}
                </td>
                <td className={designSystem.table.cell}>
                  {company.type === 'beneficiary' ? (
                    getStatusBadge(company.beneficiaryDetails?.verificationStatus || 'pending', true)
                  ) : (
                    getStatusBadge(company.complianceStatus || 'pending', false)
                  )}
                </td>
                <td className={designSystem.table.cell}>
                  <ActionMenu
                    items={[
                      {
                        label: 'Aprovar',
                        icon: <CheckCircleIcon className="w-4 h-4" />,
                        onClick: () => handleApproveCompany(company),
                        variant: 'default',
                        hidden: (() => {
                          const status = company.type === 'beneficiary' 
                            ? company.beneficiaryDetails?.verificationStatus 
                            : company.complianceStatus;
                          return status === 'verified';
                        })()
                      },
                      {
                        label: 'Rejeitar',
                        icon: <XCircleIcon className="w-4 h-4" />,
                        onClick: () => handleRejectCompany(company),
                        variant: 'default',
                        hidden: (() => {
                          const status = company.type === 'beneficiary' 
                            ? company.beneficiaryDetails?.verificationStatus 
                            : company.complianceStatus;
                          return status === 'rejected';
                        })()
                      },
                      {
                        label: 'Editar',
                        icon: <PencilIcon className="w-4 h-4" />,
                        onClick: () => handleEditCompany(company),
                        variant: 'default'
                      },
                      {
                        label: 'Excluir',
                        icon: <TrashIcon className="w-4 h-4" />,
                        onClick: () => handleDeleteCompany(company),
                        variant: 'danger',
                        hidden: company.hasUser
                      }
                    ]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  const renderProjects = () => (
    <div className={designSystem.table.container}>
      {/* Search and Filters */}
      <div className="p-6 pb-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome do projeto ou empresa..."
                value={projectSearchTerm}
                onChange={(e) => setProjectSearchTerm(e.target.value)}
                className={`${designSystem.input.base} pl-10 pr-4`}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={projectFilterStatus}
                onChange={(e) => setProjectFilterStatus(e.target.value as any)}
                className="pl-3 pr-10 py-2 rounded-lg border border-gray-300 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
              >
                <option value="all">Todos os status</option>
                <option value="draft">Rascunho</option>
                <option value="submitted">Submetido</option>
                <option value="under_review">Em Revisão</option>
                <option value="approved">Aprovado</option>
                <option value="active">Ativo</option>
                <option value="completed">Concluído</option>
                <option value="rejected">Rejeitado</option>
                <option value="suspended">Suspenso</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
                <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          {projectsTotal} projeto(s) encontrado(s)
        </div>
      </div>

      {/* Projects Table */}
      {loadingProjects ? (
        <div className="flex items-center gap-2 text-navy-600 p-6">
          <ArrowPathIcon className="w-5 h-5 animate-spin" /> 
          Carregando projetos...
        </div>
      ) : errorProjects ? (
        <div className="text-red-600 p-6">{errorProjects}</div>
      ) : projects.length === 0 ? (
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum projeto encontrado</h3>
            <p className="text-gray-600">
              Não há projetos cadastrados no sistema ainda.
            </p>
            <div className="mt-4">
              <Button 
                variant="outline" 
                onClick={() => navigate('/project-registration')}
                icon={<PlusIcon className="w-4 h-4" />}
              >
                Cadastrar Novo Projeto
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <table className={designSystem.table.table}>
            <thead className={designSystem.table.header}>
              <tr>
                <th className={designSystem.table.headerCell}>Nome do Projeto</th>
                <th className={designSystem.table.headerCell}>Empresa</th>
                <th className={designSystem.table.headerCell}>Valor Solicitado</th>
                <th className={designSystem.table.headerCell}>Status</th>
                <th className={designSystem.table.headerCell}>Data de Criação</th>
                <th className={designSystem.table.headerCell}>Ações</th>
              </tr>
            </thead>
            <tbody className={designSystem.table.body}>
              {projects.map((project) => (
                <tr key={project.id} className={designSystem.table.row}>
                  <td className={designSystem.table.cell}>
                    <div>
                      <div className="font-medium">{project.name}</div>
                      {project.summary && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {project.summary.substring(0, 100)}...
                        </div>
                      )}
                    </div>
                  </td>
                  <td className={designSystem.table.cell}>
                    <div>
                      <div className="font-medium">{project.company.name}</div>
                      <div className="text-xs text-gray-500">{project.company.cnpj}</div>
                    </div>
                  </td>
                  <td className={designSystem.table.cell}>
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(project.totalAmountRequested)}
                  </td>
                  <td className={designSystem.table.cell}>
                    {getProjectStatusBadge(project.status)}
                  </td>
                  <td className={designSystem.table.cell}>
                    {new Date(project.createdAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td className={designSystem.table.cell}>
                    <ActionMenu
                      items={[
                        {
                          label: 'Visualizar',
                          icon: <EyeIcon className="w-4 h-4" />,
                          onClick: () => handleViewProject(project.id),
                          variant: 'default'
                        },
                        {
                          label: 'Aprovar',
                          icon: <CheckCircleIcon className="w-4 h-4" />,
                          onClick: () => handleApproveProject(project),
                          variant: 'default',
                          hidden: ['approved', 'active', 'completed', 'rejected'].includes(project.status)
                        },
                        {
                          label: 'Rejeitar',
                          icon: <XCircleIcon className="w-4 h-4" />,
                          onClick: () => handleRejectProject(project),
                          variant: 'default',
                          hidden: ['rejected', 'completed'].includes(project.status)
                        },
                        {
                          label: 'Excluir',
                          icon: <TrashIcon className="w-4 h-4" />,
                          onClick: () => handleDeleteProject(project),
                          variant: 'danger',
                          hidden: ['active', 'completed'].includes(project.status)
                        }
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination */}
          {projectsTotalPages > 1 && (
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Página {projectsPage} de {projectsTotalPages}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setProjectsPage(p => Math.max(1, p - 1))}
                  disabled={projectsPage === 1}
                >
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setProjectsPage(p => Math.min(projectsTotalPages, p + 1))}
                  disabled={projectsPage === projectsTotalPages}
                >
                  Próxima
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderNewAdminModal = () => {
    if (!newAdminOpen) return null;
    return (
      <Portal>
        <div className="fixed inset-0 z-[9999] bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-impacta-500/20">
            <div className="flex justify-between items-center p-6 border-b border-impacta-500/20">
              <h3 className="text-xl font-bold text-navy">Novo Usuário</h3>
              <button
                onClick={() => setNewAdminOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleCreateAdmin} className="space-y-4">
                <ValidatedInput
                  label="Nome"
                  placeholder="Digite o nome completo"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, name: e.target.value }))}
                  onBlur={(e) => userValidation.handleFieldBlur('name', e.target.value, 'user')}
                  error={userValidation.getFieldError('name')}
                  required
                  maxLength={255}
                  showCharCount
                  helperText="Nome completo do administrador"
                />
                <ValidatedInput
                  label="E-mail"
                  type="email"
                  placeholder="admin@impacta.com"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, email: e.target.value }))}
                  onBlur={(e) => userValidation.handleFieldBlur('email', e.target.value, 'user')}
                  error={userValidation.getFieldError('email')}
                  required
                  maxLength={255}
                  helperText="E-mail corporativo para acesso ao sistema"
                />
                <ValidatedSelect
                  label="Papel"
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, role: e.target.value as any }))}
                  onBlur={(e) => userValidation.handleFieldBlur('role', e.target.value, 'user')}
                  error={userValidation.getFieldError('role')}
                  required
                  options={[
                    { value: 'admin', label: 'Admin' },
                    { value: 'super_admin', label: 'Super Admin' }
                  ]}
                  helperText="Super Admin tem permissões completas no sistema"
                />
              </form>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-impacta-500/20">
              <Button type="button" variant="ghost" onClick={() => setNewAdminOpen(false)}>Cancelar</Button>
              <Button type="submit" loading={creatingAdmin} onClick={handleCreateAdmin}>Salvar</Button>
            </div>
          </div>
        </div>
      </Portal>
    );
  };

  const renderCompanyModal = () => {
    if (!companyModalOpen) return null;
    return (
      <Portal>
        <div className="fixed inset-0 z-[9999] bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-impacta-500/20">
            <div className="flex justify-between items-center p-6 border-b border-impacta-500/20">
              <h3 className="text-xl font-bold text-navy">
                {editingCompany ? 'Editar Empresa' : 'Nova Empresa'}
              </h3>
              <button
                onClick={() => setCompanyModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="p-6">
            <form onSubmit={handleSaveCompany} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ValidatedInput
                  label="Nome da Empresa"
                  placeholder="Digite o nome da empresa"
                  value={companyForm.name}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, name: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('name', e.target.value, 'company')}
                  error={companyValidation.getFieldError('name')}
                  required
                  maxLength={255}
                  showCharCount
                />
                <ValidatedInput
                  label="CNPJ"
                  placeholder="00.000.000/0000-00"
                  value={companyForm.cnpj}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, cnpj: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('cnpj', e.target.value, 'company')}
                  error={companyValidation.getFieldError('cnpj')}
                  required
                  helperText="Digite apenas os 14 dígitos ou use a formatação padrão"
                />
              </div>

              <ValidatedInput
                label="Descrição"
                type="textarea"
                rows={3}
                placeholder="Descrição detalhada da empresa e suas atividades"
                value={companyForm.description}
                onChange={(e) => setCompanyForm((s) => ({ ...s, description: e.target.value }))}
                onBlur={(e) => companyValidation.handleFieldBlur('description', e.target.value, 'company')}
                error={companyValidation.getFieldError('description')}
                required
                minLength={50}
                maxLength={1000}
                showCharCount
                helperText="Mínimo de 50 caracteres, máximo de 1000"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ValidatedInput
                  label="Data de Fundação"
                  type="date"
                  value={companyForm.foundedAt}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, foundedAt: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('foundedAt', e.target.value, 'company')}
                  error={companyValidation.getFieldError('foundedAt')}
                  required
                />
                <ValidatedInput
                  label="Website"
                  type="url"
                  placeholder="https://exemplo.com"
                  value={companyForm.website || ''}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, website: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('website', e.target.value, 'company')}
                  error={companyValidation.getFieldError('website')}
                  helperText="URL completa do site da empresa"
                />
                <ValidatedSelect
                  label="Tipo"
                  value={companyForm.type}
                  onChange={(e) => {
                    const newType = e.target.value as 'beneficiary' | 'investor';
                    setCompanyForm((s) => ({ 
                      ...s, 
                      type: newType,
                      // Reset type-specific fields when switching types
                      ...(newType === 'beneficiary' ? {
                        category: 'ngo',
                        primarySdg: undefined,
                        secondarySdgs: []
                      } : {
                        category: '',
                        primarySdg: undefined,
                        secondarySdgs: undefined
                      })
                    }));
                  }}
                  required
                  options={[
                    { value: 'beneficiary', label: 'Beneficiária' },
                    { value: 'investor', label: 'Investidora' }
                  ]}
                />
              </div>

              {/* Category field for beneficiary companies */}
              {companyForm.type === 'beneficiary' && (
                <>
                  <ValidatedSelect
                    label="Categoria"
                    value={companyForm.category}
                    onChange={(e) => setCompanyForm((s) => ({ ...s, category: e.target.value }))}
                    onBlur={(e) => companyValidation.handleFieldBlur('category', e.target.value, 'company')}
                    error={companyValidation.getFieldError('category')}
                    required
                    options={[
                      { value: 'ngo', label: 'ONG' },
                      { value: 'social_enterprise', label: 'Empresa Social' },
                      { value: 'cooperative', label: 'Cooperativa' },
                      { value: 'other', label: 'Outro' }
                    ]}
                    helperText="Tipo de organização beneficiária"
                  />
                  
                  {/* SDG Selection for Beneficiary Companies */}
                  <div className="space-y-4 pt-4 border-t border-gray-200">
                    <h4 className="text-md font-semibold text-navy">Objetivos de Desenvolvimento Sustentável (ODS)</h4>
                    
                    <ValidatedSelect
                      label="ODS Principal"
                      value={companyForm.primarySdg?.toString() || ''}
                      onChange={(e) => setCompanyForm((s) => ({ ...s, primarySdg: e.target.value ? parseInt(e.target.value) : undefined }))}
                      onBlur={(e) => companyValidation.handleFieldBlur('primarySdg', e.target.value, 'company')}
                      error={companyValidation.getFieldError('primarySdg')}
                      required
                      options={[
                        { value: '', label: 'Selecione o ODS principal' },
                        { value: '1', label: 'ODS 1: Erradicação da Pobreza' },
                        { value: '2', label: 'ODS 2: Fome Zero e Agricultura Sustentável' },
                        { value: '3', label: 'ODS 3: Saúde e Bem-Estar' },
                        { value: '4', label: 'ODS 4: Educação de Qualidade' },
                        { value: '5', label: 'ODS 5: Igualdade de Gênero' },
                        { value: '6', label: 'ODS 6: Água Potável e Saneamento' },
                        { value: '7', label: 'ODS 7: Energia Limpa e Acessível' },
                        { value: '8', label: 'ODS 8: Trabalho Decente e Crescimento Econômico' },
                        { value: '9', label: 'ODS 9: Indústria, Inovação e Infraestrutura' },
                        { value: '10', label: 'ODS 10: Redução das Desigualdades' },
                        { value: '11', label: 'ODS 11: Cidades e Comunidades Sustentáveis' },
                        { value: '12', label: 'ODS 12: Consumo e Produção Responsáveis' },
                        { value: '13', label: 'ODS 13: Ação Contra a Mudança Global do Clima' },
                        { value: '14', label: 'ODS 14: Vida na Água' },
                        { value: '15', label: 'ODS 15: Vida Terrestre' },
                        { value: '16', label: 'ODS 16: Paz, Justiça e Instituições Eficazes' },
                        { value: '17', label: 'ODS 17: Parcerias e Meios de Implementação' }
                      ]}
                      helperText="ODS que mais se relaciona com a atuação da empresa"
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ODS Secundários (opcional)
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto border border-gray-300 rounded-lg p-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((sdg) => {
                          const sdgLabels: Record<number, string> = {
                            1: 'Erradicação da Pobreza',
                            2: 'Fome Zero e Agricultura',
                            3: 'Saúde e Bem-Estar',
                            4: 'Educação de Qualidade',
                            5: 'Igualdade de Gênero',
                            6: 'Água Potável e Saneamento',
                            7: 'Energia Limpa e Acessível',
                            8: 'Trabalho Decente',
                            9: 'Indústria e Inovação',
                            10: 'Redução das Desigualdades',
                            11: 'Cidades Sustentáveis',
                            12: 'Consumo Responsável',
                            13: 'Ação Contra o Clima',
                            14: 'Vida na Água',
                            15: 'Vida Terrestre',
                            16: 'Paz e Justiça',
                            17: 'Parcerias'
                          };
                          
                          const isDisabled = companyForm.primarySdg === sdg;
                          const isChecked = companyForm.secondarySdgs?.includes(sdg) || false;
                          
                          return (
                            <label 
                              key={sdg} 
                              className={`flex items-center space-x-2 cursor-pointer ${isDisabled ? 'opacity-50' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                disabled={isDisabled}
                                onChange={(e) => {
                                  const currentSdgs = companyForm.secondarySdgs || [];
                                  const newSdgs = e.target.checked
                                    ? [...currentSdgs, sdg]
                                    : currentSdgs.filter(s => s !== sdg);
                                  setCompanyForm((s) => ({ ...s, secondarySdgs: newSdgs }));
                                }}
                                className="w-4 h-4 text-navy-600 border-gray-300 rounded focus:ring-navy-500"
                              />
                              <span className={`text-sm ${isDisabled ? 'text-gray-400' : 'text-gray-700'}`}>
                                {sdg}. {sdgLabels[sdg]}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      <p className="mt-2 text-sm text-gray-600">
                        O ODS principal não pode ser selecionado como secundário
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Additional Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ValidatedInput
                  label="Setor"
                  placeholder="Ex: Tecnologia, Saúde, Educação"
                  value={companyForm.sector || ''}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, sector: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('sector', e.target.value, 'company')}
                  error={companyValidation.getFieldError('sector')}
                  maxLength={100}
                />
                <ValidatedInput
                  label="E-mail da Empresa"
                  type="email"
                  placeholder="contato@empresa.com"
                  value={companyForm.companyEmail || ''}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, companyEmail: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('companyEmail', e.target.value, 'company')}
                  error={companyValidation.getFieldError('companyEmail')}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ValidatedInput
                  label="Cidade"
                  placeholder="São Paulo"
                  value={companyForm.city || ''}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, city: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('city', e.target.value, 'company')}
                  error={companyValidation.getFieldError('city')}
                  maxLength={100}
                />
                <ValidatedInput
                  label="Estado"
                  placeholder="SP"
                  value={companyForm.state || ''}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, state: e.target.value.toUpperCase() }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('state', e.target.value, 'company')}
                  error={companyValidation.getFieldError('state')}
                  maxLength={2}
                  helperText="Sigla do estado (2 letras)"
                />
                <ValidatedInput
                  label="País"
                  placeholder="Brasil"
                  value={companyForm.country || 'Brasil'}
                  onChange={(e) => setCompanyForm((s) => ({ ...s, country: e.target.value }))}
                  onBlur={(e) => companyValidation.handleFieldBlur('country', e.target.value, 'company')}
                  error={companyValidation.getFieldError('country')}
                  maxLength={100}
                />
              </div>

              <Checkbox
                id="requiresModeration"
                checked={companyForm.requiresModeration ?? false}
                onChange={(checked) => setCompanyForm((s) => ({ ...s, requiresModeration: checked }))}
                label="Requer moderação"
                variant="navy"
                size="md"
              />
            </form>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-impacta-500/20">
              <Button type="button" variant="ghost" onClick={() => setCompanyModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" loading={savingCompany} onClick={handleSaveCompany}>
                {editingCompany ? 'Atualizar' : 'Criar'} Empresa
              </Button>
            </div>
          </div>
        </div>
      </Portal>
    );
  };

  // Prepare stats for DashboardStatsGrid
  const stats = [
    {
      title: 'Total de Usuários',
      value: users.length,
      icon: <UsersIcon className="w-6 h-6" />,
      color: 'blue' as const,
      description: 'Usuários cadastrados no sistema'
    },
    {
      title: 'Empresas Cadastradas',
      value: adminCompanies.length,
      icon: <BuildingOfficeIcon className="w-6 h-6" />,
      color: 'green' as const,
      description: 'Empresas beneficiárias e investidoras'
    },
    {
      title: 'Total de Projetos',
      value: projectsTotal || 0,
      icon: <DocumentTextIcon className="w-6 h-6" />,
      color: 'purple' as const,
      description: 'Projetos cadastrados no sistema'
    }
  ];

  // Prepare tabs for TabNavigation
  const tabs = [
    {
      id: 'users',
      label: 'Usuários',
      icon: <UsersIcon className="w-4 h-4" />,
      count: users.length
    },
    {
      id: 'companies',
      label: 'Empresas',
      icon: <BuildingOfficeIcon className="w-4 h-4" />,
      count: adminCompanies.length
    },
    {
      id: 'projects',
      label: 'Projetos',
      icon: <DocumentTextIcon className="w-4 h-4" />,
      count: projectsTotal
    }
  ];

  const renderApprovalModal = () => {
    if (!approvalModalOpen || !selectedCompany) return null;
    
    return (
      <Portal>
        <div className="fixed inset-0 z-[9999] bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-impacta-500/20">
            <div className="flex justify-between items-center p-6 border-b border-impacta-500/20">
              <h3 className="text-xl font-bold text-navy">Aprovar Empresa</h3>
              <button
                onClick={() => setApprovalModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                  <CheckCircleIcon className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Confirmar aprovação de:</p>
                  <p className="font-semibold text-navy">{selectedCompany.name}</p>
                  <p className="text-xs text-gray-500">CNPJ: {selectedCompany.cnpj}</p>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-green-800">
                  Ao aprovar esta empresa, ela será marcada como <strong>verificada</strong> e 
                  poderá acessar todas as funcionalidades do sistema.
                </p>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 p-6 border-t border-impacta-500/20">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setApprovalModalOpen(false)}
                disabled={processingApproval}
              >
                Cancelar
              </Button>
              <Button 
                type="button" 
                variant="primary"
                onClick={confirmApproveCompany}
                loading={processingApproval}
                icon={<CheckCircleIcon className="w-4 h-4" />}
              >
                Aprovar Empresa
              </Button>
            </div>
          </div>
        </div>
      </Portal>
    );
  };

  const renderRejectionModal = () => {
    if (!rejectionModalOpen || !selectedCompany) return null;
    
    return (
      <Portal>
        <div className="fixed inset-0 z-[9999] bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-impacta-500/20">
            <div className="flex justify-between items-center p-6 border-b border-impacta-500/20">
              <h3 className="text-xl font-bold text-navy">Rejeitar Empresa</h3>
              <button
                onClick={() => setRejectionModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full">
                  <XCircleIcon className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Rejeitar cadastro de:</p>
                  <p className="font-semibold text-navy">{selectedCompany.name}</p>
                  <p className="text-xs text-gray-500">CNPJ: {selectedCompany.cnpj}</p>
                </div>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-yellow-800">
                  A empresa será marcada como <strong>rejeitada</strong> e será necessário 
                  informar o motivo da rejeição.
                </p>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Motivo da rejeição *
                </label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-navy-500 min-h-[100px]"
                  placeholder="Descreva o motivo da rejeição..."
                  required
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-3 p-6 border-t border-impacta-500/20">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setRejectionModalOpen(false)}
                disabled={processingApproval}
              >
                Cancelar
              </Button>
              <Button 
                type="button" 
                variant="danger"
                onClick={confirmRejectCompany}
                loading={processingApproval}
                icon={<XCircleIcon className="w-4 h-4" />}
              >
                Rejeitar Empresa
              </Button>
            </div>
          </div>
        </div>
      </Portal>
    );
  };

  // Prepare actions for header
  const headerActions = (
    <>
      {activeTab === 'companies' && (
        <div className="flex gap-2">
          <Button variant="primary" onClick={handleCreateCompany} icon={<PlusIcon className="w-5 h-5" />}>
            Nova Empresa
          </Button>
          <Button 
            variant="outline" 
            onClick={() => navigate('/project-registration')} 
            icon={<PlusIcon className="w-5 h-5" />}
          >
            Cadastrar Projeto
          </Button>
        </div>
      )}
      {activeTab === 'users' && (
        <div className="flex gap-2">
          <Button variant="primary" onClick={() => setNewAdminOpen(true)} icon={<UserPlusIcon className="w-5 h-5" />}>
            Novo Admin
          </Button>
          <Button 
            variant="outline" 
            onClick={() => navigate('/project-registration')} 
            icon={<PlusIcon className="w-5 h-5" />}
          >
            Cadastrar Projeto
          </Button>
        </div>
      )}
      {activeTab === 'projects' && (
        <Button 
          variant="primary" 
          onClick={() => navigate('/project-registration')} 
          icon={<PlusIcon className="w-5 h-5" />}
        >
          Novo Projeto
        </Button>
      )}
      <Button variant="outline" onClick={() => { 
        void loadUsers(); 
        void loadAdminCompanies(); 
        if (activeTab === 'projects') {
          void loadProjects();
        }
      }} icon={<ArrowPathIcon className="w-5 h-5" />}>
        Atualizar
      </Button>
    </>
  );

  return (
    <DashboardPageLayout
      title="Painel Administrativo"
      subtitle="Gerencie usuários, empresas e projetos do sistema"
      showBackButton={true}
      actions={headerActions}
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <DashboardStatsGrid stats={stats} columns={3} />
        
        {/* Tab Navigation */}
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab as TabKey)}
          variant="admin"
        />
        
        {/* Tab Content */}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'companies' && renderCompanies()}
        {activeTab === 'projects' && renderProjects()}
        
        {/* Modals */}
        {renderNewAdminModal()}
        {renderCompanyModal()}
        {renderApprovalModal()}
        {renderRejectionModal()}
      </div>
    </DashboardPageLayout>
  );
};

export default AdminDashboard;


