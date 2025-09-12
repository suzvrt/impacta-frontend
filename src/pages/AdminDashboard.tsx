import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { designSystem } from '../styles/components';
import { companiesApi, api } from '../services/api';
import { API_CONFIG } from '../config/api';
import type { BeneficiaryCompany, InvestorCompany } from '../interfaces/Company';
import { tokenManager } from '../services/authApi';
import { ArrowLeftIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, UserPlusIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

type TabKey = 'users' | 'companies';
type CompanySubTab = 'beneficiary' | 'investor';

interface NewAdminForm {
  name: string;
  email: string;
  role: 'admin' | 'super_admin';
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('users');
  const [companySubTab, setCompanySubTab] = useState<CompanySubTab>('beneficiary');
  const [beneficiaries, setBeneficiaries] = useState<BeneficiaryCompany[]>([]);
  const [investors, setInvestors] = useState<InvestorCompany[]>([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [errorCompanies, setErrorCompanies] = useState<string | null>(null);

  const [newAdminOpen, setNewAdminOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState<NewAdminForm>({ name: '', email: '', role: 'admin' });
  const [creatingAdmin, setCreatingAdmin] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [errorUsers, setErrorUsers] = useState<string | null>(null);

  const isAdmin = useMemo(() => {
    const u = tokenManager.getUserData();
    return u?.role === 'admin' || u?.role === 'super_admin';
  }, []);

  useEffect(() => {
    // Remove the automatic redirect - let AdminOnlyRoute handle permissions
    // The AdminOnlyRoute component already handles access control properly
  }, []);

  const loadCompanies = async () => {
    setLoadingCompanies(true);
    setErrorCompanies(null);
    try {
      const [beneficiaryList, investorList] = await Promise.all([
        companiesApi.getAll(),
        api.get(API_CONFIG.endpoints.investorCompanies.list).then(r => (Array.isArray(r.data) ? r.data : [])),
      ]);
      setBeneficiaries(beneficiaryList as any);
      setInvestors(investorList as any);
    } catch (e) {
      setErrorCompanies('Falha ao carregar empresas');
    } finally {
      setLoadingCompanies(false);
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

  useEffect(() => {
    if (!isAdmin) return;
    void loadCompanies();
    void loadUsers();
  }, [isAdmin]);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdmin.name || !newAdmin.email) return;
    setCreatingAdmin(true);
    try {
      await api.post(`${API_CONFIG.baseURL}/admin/users/invite`, { name: newAdmin.name, email: newAdmin.email, role: newAdmin.role });
      setNewAdmin({ name: '', email: '', role: 'admin' });
      setNewAdminOpen(false);
      await loadUsers();
    } catch (err) {
      // Silent fail with UI message
      alert('Erro ao criar administrador');
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleUserRoleChange = async (userId: number, role: 'admin' | 'super_admin' | 'company' | 'investor_company') => {
    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/users/${userId}/role`, { role });
      await loadUsers();
    } catch {
      alert('Erro ao atualizar papel do usuário');
    }
  };

  const handleUserStatusToggle = async (userId: number, isActive: boolean) => {
    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/users/${userId}/status`, { isActive: !isActive });
      await loadUsers();
    } catch {
      alert('Erro ao atualizar status do usuário');
    }
  };

  const handleBeneficiaryVerification = async (companyId: number, status: 'pending' | 'verified' | 'rejected') => {
    try {
      await api.patch(`${API_CONFIG.baseURL}/admin/companies/beneficiary/${companyId}/verification`, { status });
      await loadCompanies();
    } catch {
      alert('Erro ao atualizar verificação');
    }
  };

  const handleComplianceRequest = async (companyId: number) => {
    const requested = prompt('Quais documentos são necessários? (separe por vírgula)') || '';
    try {
      await api.post(`${API_CONFIG.baseURL}/admin/companies/${companyId}/compliance/request`, { requestedDocuments: requested.split(',').map(s => s.trim()).filter(Boolean) });
      await loadCompanies();
      alert('Solicitação registrada');
    } catch {
      alert('Erro ao solicitar documentos');
    }
  };

  const renderHeader = () => (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="p-2 rounded-lg border border-navy-200 hover:bg-navy-50"
          title="Voltar"
        >
          <ArrowLeftIcon className="w-5 h-5 text-navy-700" />
        </button>
        <h1 className={designSystem.heading.h2}>Painel Administrativo</h1>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="primary" onClick={() => setNewAdminOpen(true)} icon={<UserPlusIcon className="w-5 h-5" />}>
          Novo Admin
        </Button>
        <Button variant="outline" onClick={() => { void loadUsers(); void loadCompanies(); }} icon={<ArrowPathIcon className="w-5 h-5" />}>
          Atualizar
        </Button>
      </div>
    </div>
  );

  const renderTabs = () => (
    <div className="flex gap-2 mb-4">
      <button
        className={`px-4 py-2 rounded-xl border transition-all duration-200 ${activeTab === 'users' ? 'bg-navy text-white border-navy shadow-sm' : 'bg-white border-navy-200 text-navy hover:bg-navy-50 hover:border-navy-300'}`}
        onClick={() => setActiveTab('users')}
      >
        Usuários
      </button>
      <button
        className={`px-4 py-2 rounded-xl border transition-all duration-200 ${activeTab === 'companies' ? 'bg-navy text-white border-navy shadow-sm' : 'bg-white border-navy-200 text-navy hover:bg-navy-50 hover:border-navy-300'}`}
        onClick={() => setActiveTab('companies')}
      >
        Empresas
      </button>
    </div>
  );

  const renderUsers = () => (
    <div className={designSystem.table.container}>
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
              {users.map((u) => (
                <tr key={u.id} className={designSystem.table.row}>
                  <td className={designSystem.table.cell}>{u.name}</td>
                  <td className={designSystem.table.cell}>{u.email}</td>
                  <td className={designSystem.table.cell}>
                    <select
                      className="border border-navy-200 rounded-lg px-2 py-1"
                      value={u.role}
                      onChange={(e) => handleUserRoleChange(u.id, e.target.value as any)}
                    >
                      <option value="admin">Admin</option>
                      <option value="super_admin">Super Admin</option>
                      <option value="company">Beneficiário</option>
                      <option value="investor_company">Investidor</option>
                    </select>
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
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="small" onClick={() => handleUserStatusToggle(u.id, u.isActive)}>
                        {u.isActive ? 'Desativar' : 'Ativar'}
                      </Button>
                    </div>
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

  const getStatusText = (status: string, isBeneficiary: boolean) => {
    if (isBeneficiary) {
      switch (status) {
        case 'verified':
          return 'Verificada';
        case 'pending':
          return 'Pendente';
        case 'rejected':
          return 'Rejeitada';
        default:
          return status;
      }
    } else {
      switch (status) {
        case 'approved':
          return 'Aprovada';
        case 'pending':
          return 'Pendente';
        case 'rejected':
          return 'Rejeitada';
        default:
          return status;
      }
    }
  };

  const renderCompanies = () => (
    <div className={designSystem.table.container}>
      <div className="flex items-center gap-2 mb-4 p-6 pb-4">
        <button
          className={`px-3 py-2 rounded-lg border transition-all duration-200 ${companySubTab === 'beneficiary' ? 'bg-navy text-white border-navy shadow-sm' : 'bg-white border-navy-200 text-navy hover:bg-navy-50 hover:border-navy-300'}`}
          onClick={() => setCompanySubTab('beneficiary')}
        >
          Beneficiárias
        </button>
        <button
          className={`px-3 py-2 rounded-lg border transition-all duration-200 ${companySubTab === 'investor' ? 'bg-navy text-white border-navy shadow-sm' : 'bg-white border-navy-200 text-navy hover:bg-navy-50 hover:border-navy-300'}`}
          onClick={() => setCompanySubTab('investor')}
        >
          Investidoras
        </button>
      </div>
      {loadingCompanies ? (
        <div className="flex items-center gap-2 text-navy-600 p-6"><ArrowPathIcon className="w-5 h-5 animate-spin" /> Carregando empresas...</div>
      ) : errorCompanies ? (
        <div className="text-red-600 p-6">{errorCompanies}</div>
      ) : (
        <table className={designSystem.table.table}>
            <thead className={designSystem.table.header}>
              <tr>
                <th className={designSystem.table.headerCell}>Nome</th>
                <th className={designSystem.table.headerCell}>Tipo</th>
                <th className={designSystem.table.headerCell}>Status</th>
                <th className={designSystem.table.headerCell}>Ações</th>
              </tr>
            </thead>
            <tbody className={designSystem.table.body}>
              {(companySubTab === 'beneficiary' ? beneficiaries : investors).map((c: any) => (
                <tr key={c.id} className={designSystem.table.row}>
                  <td className={designSystem.table.cell}>{c.name}</td>
                  <td className={designSystem.table.cell}>{getCompanyTypeText(c.type)}</td>
                  <td className={designSystem.table.cell}>
                    {companySubTab === 'beneficiary' ? (
                      <span className="inline-flex items-center gap-1 text-navy-700">{getStatusText(c?.beneficiaryDetails?.verificationStatus || 'pending', true)}</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-navy-700">{getStatusText(c.complianceStatus || 'pending', false)}</span>
                    )}
                  </td>
                  <td className={designSystem.table.cell}>
                    <div className="flex items-center gap-2 flex-wrap">
                      {companySubTab === 'beneficiary' ? (
                        <>
                          <Button variant="success" size="small" onClick={() => handleBeneficiaryVerification(c.id, 'verified')}>
                            Verificar
                          </Button>
                          <Button variant="danger" size="small" onClick={() => handleBeneficiaryVerification(c.id, 'rejected')}>
                            Rejeitar
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button variant="warning" size="small" onClick={() => handleComplianceRequest(c.id)} icon={<ExclamationTriangleIcon className="w-4 h-4" />}>
                            Solicitar Documentos
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      )}
    </div>
  );

  const renderNewAdminModal = () => {
    if (!newAdminOpen) return null;
    return (
      <div className={designSystem.modal.overlay}>
        <div className={`${designSystem.modal.content} w-full max-w-lg`}>
          <div className={designSystem.modal.header}>
            <h3 className={designSystem.modal.title}>Novo Usuário</h3>
            <button
              onClick={() => setNewAdminOpen(false)}
              className={designSystem.modal.closeButton}
              aria-label="Fechar modal"
            >
              ✕
            </button>
          </div>
          <div className={designSystem.modal.body}>
            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div>
                <label className={designSystem.form.label.base}>Nome</label>
                <input
                  className={designSystem.input.base}
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className={designSystem.form.label.base}>E-mail</label>
                <input
                  type="email"
                  className={designSystem.input.base}
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, email: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className={designSystem.form.label.base}>Papel</label>
                <select
                  className={designSystem.select.base}
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin((s) => ({ ...s, role: e.target.value as any }))}
                >
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
            </form>
          </div>
          <div className={designSystem.modal.footer}>
            <Button type="button" variant="ghost" onClick={() => setNewAdminOpen(false)}>Cancelar</Button>
            <Button type="submit" loading={creatingAdmin} onClick={handleCreateAdmin}>Salvar</Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={designSystem.container}>
      {renderHeader()}
      {renderTabs()}
      {activeTab === 'users' ? renderUsers() : renderCompanies()}
      {renderNewAdminModal()}
    </div>
  );
};

export default AdminDashboard;


