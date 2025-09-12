import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Alert } from '../components/ui/Alert';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { useAuth } from '../components/auth';
import { useInvestments } from '../hooks/useInvestments';
import { api } from '../services/api';

interface Investment {
  id: number;
  projectId: number;
  investorId: number;
  type: string;
  amount: string;
  status: string;
  disbursementMethod: string;
  notes?: string;
  rejectionReason?: string;
  approvedBy?: number;
  approvedAt?: string;
  disbursedAt?: string;
  expectedReturnDate?: string;
  impactScore?: string;
  createdAt: string;
  updatedAt: string;
  investor: {
    id: number;
    name: string;
    email: string;
  };
  investorCompany?: {
    id: number;
    name: string;
  };
  approver?: {
    id: number;
    name: string;
  };
}

interface Project {
  id: number;
  name: string;
  totalAmountRequested: string;
  status: string;
  beneficiaryCompany: {
    id: number;
    name: string;
  };
}

const INVESTMENT_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente', color: 'yellow' },
  { value: 'approved', label: 'Aprovado', color: 'green' },
  { value: 'rejected', label: 'Rejeitado', color: 'red' },
  { value: 'cancelled', label: 'Cancelado', color: 'gray' },
  { value: 'completed', label: 'Concluído', color: 'blue' },
  { value: 'disbursed', label: 'Desembolsado', color: 'purple' },
];

const INVESTMENT_TYPE_LABELS = {
  equity: 'Patrimônio',
  debt: 'Dívida',
  grant: 'Subvenção',
  donation: 'Doação',
  loan: 'Empréstimo',
};

const DISBURSEMENT_METHOD_LABELS = {
  lump_sum: 'Valor Único',
  by_phases: 'Por Fases',
  milestone_based: 'Baseado em Marcos',
  monthly: 'Mensal',
};

const getStatusColor = (status: string) => {
  const statusOption = INVESTMENT_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.color || 'gray';
};

const getStatusLabel = (status: string) => {
  const statusOption = INVESTMENT_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.label || status;
};

const formatCurrency = (amount: string) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(parseFloat(amount));
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR');
};

const InvestmentManagement: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { user } = useAuth();
  const { 
    getProjectInvestments, 
    approveInvestment, 
    rejectInvestment, 
    bulkApproveInvestments,
    bulkRejectInvestments,
    disburseInvestment,
    isLoading, 
    error 
  } = useInvestments();
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [project, setProject] = useState<Project | null>(null);
  const [isLoadingProject, setIsLoadingProject] = useState(true);
  const [selectedInvestment, setSelectedInvestment] = useState<Investment | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  // Filters
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed' | 'disbursed'>('all');
  const [methodFilter, setMethodFilter] = useState<'all' | 'lump_sum' | 'by_phases' | 'milestone_based' | 'monthly'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Bulk selection
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [showBulkApprove, setShowBulkApprove] = useState(false);
  const [showBulkReject, setShowBulkReject] = useState(false);
  const [bulkReason, setBulkReason] = useState('');
  const [processingBulk, setProcessingBulk] = useState(false);

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

  useEffect(() => {
    if (projectId) {
      loadProjectData();
      loadInvestments();
    }
  }, [projectId]);

  const loadProjectData = async () => {
    try {
      // TODO: Replace with actual API call
      setProject({
        id: parseInt(projectId!),
        name: 'Projeto de Desenvolvimento Sustentável',
        totalAmountRequested: '100000.00',
        status: 'approved',
        beneficiaryCompany: {
          id: 1,
          name: 'Organização Beneficiária',
        },
      });
    } catch (err: any) {
      console.error('Error loading project data:', err);
    } finally {
      setIsLoadingProject(false);
    }
  };

  const loadInvestments = async () => {
    if (!projectId) return;
    try {
      const data = await getProjectInvestments(parseInt(projectId));
      setInvestments(data);
    } catch (err: any) {
      console.error('Error loading investments:', err);
    }
  };

  // Filters and derived data
  const filteredInvestments = useMemo(() => {
    return investments.filter(inv => {
      const statusOk = statusFilter === 'all' ? true : inv.status === statusFilter;
      const methodOk = methodFilter === 'all' ? true : inv.disbursementMethod === methodFilter;
      const searchOk = searchQuery.trim().length === 0 ? true : (
        inv.investor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inv.investor.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const created = new Date(inv.createdAt).getTime();
      const from = startDate ? new Date(startDate).getTime() : null;
      const to = endDate ? new Date(endDate).getTime() : null;
      const dateOk = (!from || created >= from) && (!to || created <= to);
      return statusOk && methodOk && searchOk && dateOk;
    });
  }, [investments, statusFilter, methodFilter, searchQuery, startDate, endDate]);

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const totalPages = Math.max(1, Math.ceil(filteredInvestments.length / pageSize));
  const paginatedInvestments = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredInvestments.slice(start, start + pageSize);
  }, [filteredInvestments, page, pageSize]);

  // Per-row actions dropdown
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const toggleMenu = (id: number) => setOpenMenuId(prev => (prev === id ? null : id));

  // Local demo actions (placeholder)
  const markAsDisbursed = async (inv: Investment) => {
    try {
      const updated = await disburseInvestment(inv.id);
      setInvestments(prev => prev.map(i => i.id === inv.id ? (updated as any) : i));
    } catch (e) {
      // noop; error surface handled by hook error state elsewhere
    } finally {
      setOpenMenuId(null);
    }
  };

  const cancelInvestmentLocal = (inv: Investment) => {
    setInvestments(prev => prev.map(i => i.id === inv.id ? { ...i, status: 'cancelled' } as Investment : i));
    setOpenMenuId(null);
  };

  // Reconciliation summary (placeholder)
  const reconciliation = useMemo(() => {
    const byStatus = filteredInvestments.reduce<Record<string, number>>((acc, inv) => {
      acc[inv.status] = (acc[inv.status] || 0) + 1;
      return acc;
    }, {});
    return byStatus;
  }, [filteredInvestments]);

  const toggleSelected = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredInvestments.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredInvestments.map(i => i.id)));
    }
  };

  const exportCsv = () => {
    const headers = ['Investidor', 'Email', 'Valor', 'Status', 'Método', 'Criado em'];
    const rows = filteredInvestments.map(inv => [
      inv.investor.name,
      inv.investor.email,
      formatCurrency(inv.amount),
      getStatusLabel(inv.status),
      DISBURSEMENT_METHOD_LABELS[inv.disbursementMethod as keyof typeof DISBURSEMENT_METHOD_LABELS],
      formatDate(inv.createdAt)
    ]);
    const csv = [headers, ...rows].map(r => r.join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'investments.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const exportCsvServer = async () => {
    if (!projectId) return;
    try {
      const response = await api.get('/investments/export/csv', {
        params: { projectId: parseInt(projectId) },
        responseType: 'blob',
      });
      const blob = new Blob([response.data as any], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `project_${projectId}_investments.csv`; a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      // fall back to client export on error
      exportCsv();
    }
  };

  const handleApproveInvestment = async () => {
    if (!selectedInvestment) return;
    try {
      const updatedInvestment = await approveInvestment(selectedInvestment.id, approvalNotes);
      setInvestments(prev => prev.map(inv => inv.id === selectedInvestment.id ? updatedInvestment : inv));
      setShowApprovalModal(false);
      setSelectedInvestment(null);
      setApprovalNotes('');
    } catch (err: any) {
      console.error('Error approving investment:', err);
    }
  };

  const handleRejectInvestment = async () => {
    if (!selectedInvestment) return;
    try {
      const updatedInvestment = await rejectInvestment(selectedInvestment.id, rejectionReason);
      setInvestments(prev => prev.map(inv => inv.id === selectedInvestment.id ? updatedInvestment : inv));
      setShowRejectionModal(false);
      setSelectedInvestment(null);
      setRejectionReason('');
    } catch (err: any) {
      console.error('Error rejecting investment:', err);
    }
  };

  const handleBulkApprove = async () => {
    setProcessingBulk(true);
    try {
      await bulkApproveInvestments(Array.from(selectedIds), approvalNotes);
      await loadInvestments();
      setSelectedIds(new Set());
      setShowBulkApprove(false);
      setApprovalNotes('');
    } catch (err: any) {
      console.error('Bulk approve error:', err);
    } finally {
      setProcessingBulk(false);
    }
  };

  const handleBulkReject = async () => {
    setProcessingBulk(true);
    try {
      await bulkRejectInvestments(Array.from(selectedIds), bulkReason);
      await loadInvestments();
      setSelectedIds(new Set());
      setShowBulkReject(false);
      setBulkReason('');
    } catch (err: any) {
      console.error('Bulk reject error:', err);
    } finally {
      setProcessingBulk(false);
    }
  };

  // Disbursement scheduling (placeholder UI only)
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleAmount, setScheduleAmount] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleNotes, setScheduleNotes] = useState('');
  const [scheduleTarget, setScheduleTarget] = useState<Investment | null>(null);

  const openSchedule = (inv: Investment) => { setScheduleTarget(inv); setScheduleOpen(true); };
  const closeSchedule = () => { setScheduleOpen(false); setScheduleTarget(null); setScheduleAmount(''); setScheduleDate(''); setScheduleNotes(''); };
  const saveSchedule = () => { /* Placeholder: integrate backend later */ closeSchedule(); };

  const getTotalFunded = () => investments.filter(inv => inv.status === 'approved').reduce((total, inv) => total + parseFloat(inv.amount), 0);
  const getFundingPercentage = () => {
    if (!project) return 0;
    const totalFunded = getTotalFunded();
    const totalRequested = parseFloat(project.totalAmountRequested);
    return totalRequested > 0 ? (totalFunded / totalRequested) * 100 : 0;
  };

  if (isLoading || isLoadingProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <Alert variant="error" title="Erro">
            {error}
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Project Header */}
        {project && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gerenciamento de Investimentos</h1>
            <p className="text-gray-600 mb-4">Projeto: <span className="font-semibold">{project.name}</span></p>
            {/* Funding Progress */}
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Valor Solicitado</h3>
                  <p className="text-2xl font-bold text-navy">{formatCurrency(project.totalAmountRequested)}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Valor Captado</h3>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(getTotalFunded().toString())}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Progresso</h3>
                  <p className="text-2xl font-bold text-blue-600">{getFundingPercentage().toFixed(1)}%</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${getFundingPercentage()}%` }} />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Filters and bulk actions */}
        <Card className="p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3" role="group" aria-label="Filtros">
            <Input placeholder="Buscar por investidor ou email" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }} aria-label="Buscar" />
            <Select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as any); setPage(1); }} options={[{ value: 'all', label: 'Todos Status' }, ...INVESTMENT_STATUS_OPTIONS.map(opt => ({ value: opt.value, label: opt.label }))]} />
            <Select value={methodFilter} onChange={(e) => { setMethodFilter(e.target.value as any); setPage(1); }} options={[{ value: 'all', label: 'Todos Métodos' }, { value: 'lump_sum', label: 'Valor Único' }, { value: 'by_phases', label: 'Por Fases' }, { value: 'milestone_based', label: 'Baseado em Marcos' }, { value: 'monthly', label: 'Mensal' }]} />
            <Input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setPage(1); }} aria-label="Data inicial" />
            <Input type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setPage(1); }} aria-label="Data final" />
          </div>
          <div className="mt-3 flex flex-wrap gap-3 items-center">
            <Button variant="outline" onClick={() => { setSearchQuery(''); setStatusFilter('all'); setMethodFilter('all'); setStartDate(''); setEndDate(''); setPage(1); }}>Limpar Filtros</Button>
            <Button variant="outline" onClick={exportCsv}>Exportar CSV</Button>
            {isAdmin && (
              <Button variant="outline" onClick={exportCsvServer}>Exportar CSV (Servidor)</Button>
            )}
            {isAdmin && selectedIds.size > 0 && (
              <div className="flex gap-2">
                <Button variant="success" onClick={() => setShowBulkApprove(true)} disabled={processingBulk}>Aprovar Selecionados ({selectedIds.size})</Button>
                <Button variant="danger" onClick={() => setShowBulkReject(true)} disabled={processingBulk}>Rejeitar Selecionados ({selectedIds.size})</Button>
              </div>
            )}
          </div>
        </Card>

        {/* Reconciliation Summary */}
        <Card className="p-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Resumo de Reconciliação</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(reconciliation).map(([status, count]) => (
              <span key={status} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200">{getStatusLabel(status)}: {count}</span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">Integração de reconciliação com o gateway de pagamento será adicionada em breve.</p>
        </Card>

        {/* Investments List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Investimentos ({filteredInvestments.length})</h2>
            {isAdmin && (
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-700">Selecionar todos</label>
                <input type="checkbox" checked={selectedIds.size === filteredInvestments.length && filteredInvestments.length > 0} onChange={toggleSelectAll} />
              </div>
            )}
          </div>

          {filteredInvestments.length === 0 ? (
            <Card className="p-6">
              <div className="text-center py-8">
                <p className="text-gray-500">Nenhum investimento encontrado com os filtros atuais.</p>
              </div>
            </Card>
          ) : (
            <>
              <div className="grid gap-6">
                {paginatedInvestments.map((investment) => (
                  <Card key={investment.id} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        {isAdmin && (
                          <input type="checkbox" checked={selectedIds.has(investment.id)} onChange={() => toggleSelected(investment.id)} className="mt-1" aria-label={`Selecionar ${investment.investor.name}`} />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">{investment.investor.name}</h3>
                            <Badge variant={getStatusColor(investment.status) as any}>{getStatusLabel(investment.status)}</Badge>
                          </div>
                          {investment.investorCompany && (
                            <p className="text-gray-600 mb-2">{investment.investorCompany.name}</p>
                          )}
                          <p className="text-sm text-gray-500">{investment.investor.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">{formatCurrency(investment.amount)}</p>
                        <p className="text-sm text-gray-500">{INVESTMENT_TYPE_LABELS[investment.type as keyof typeof INVESTMENT_TYPE_LABELS]}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div>
                        <span className="font-medium">Método de Desembolso:</span>
                        <p>{DISBURSEMENT_METHOD_LABELS[investment.disbursementMethod as keyof typeof DISBURSEMENT_METHOD_LABELS]}</p>
                      </div>
                      <div>
                        <span className="font-medium">Data de Criação:</span>
                        <p>{formatDate(investment.createdAt)}</p>
                      </div>
                      <div>
                        <span className="font-medium">Última Atualização:</span>
                        <p>{formatDate(investment.updatedAt)}</p>
                      </div>
                      <div>
                        <span className="font-medium">Agendamento:</span>
                        <p>{investment.disbursedAt ? `Agendado para ${formatDate(investment.disbursedAt)}` : 'Não agendado'}</p>
                      </div>
                    </div>

                    {/* Action history (basic) */}
                    <div className="text-xs text-gray-500 mb-4">
                      <span className="font-medium">Histórico:</span>{' '}
                      Criado em {formatDate(investment.createdAt)} • Atualizado em {formatDate(investment.updatedAt)}
                      {investment.approvedAt && <> • Aprovado em {formatDate(investment.approvedAt)}</>}
                      {investment.disbursedAt && <> • Desembolsado em {formatDate(investment.disbursedAt)}</>}
                      {investment.rejectionReason && <> • Rejeitado</>}
                    </div>

                    {/* Admin Actions */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 items-center justify-between">
                      <div className="flex gap-3">
                        {isAdmin && investment.status === 'pending' && (
                          <>
                            <Button variant="success" size="small" onClick={() => { setSelectedInvestment(investment); setShowApprovalModal(true); }}>Aprovar</Button>
                            <Button variant="danger" size="small" onClick={() => { setSelectedInvestment(investment); setShowRejectionModal(true); }}>Rejeitar</Button>
                          </>
                        )}
                        {isAdmin && investment.status === 'approved' && (
                          <Button variant="primary" size="small" onClick={() => openSchedule(investment)}>Agendar Desembolso</Button>
                        )}
                      </div>

                      {/* More actions dropdown */}
                      {isAdmin && (
                        <div className="relative">
                          <Button variant="outline" size="small" onClick={() => toggleMenu(investment.id)} aria-expanded={openMenuId === investment.id} aria-haspopup>
                            Mais Ações
                          </Button>
                          {openMenuId === investment.id && (
                            <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-10" role="menu">
                              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50" role="menuitem" onClick={() => markAsDisbursed(investment)} disabled={investment.status !== 'approved'}>
                                Marcar como Desembolsado
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50" role="menuitem" onClick={() => cancelInvestmentLocal(investment)} disabled={!(investment.status === 'pending' || investment.status === 'approved')}>
                                Cancelar (local)
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50" role="menuitem" onClick={() => setOpenMenuId(null)}>
                                Reenviar Email (em breve)
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  Página {page} de {totalPages}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="small" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                    Anterior
                  </Button>
                  <Select
                    value={pageSize}
                    onChange={(e) => { setPageSize(parseInt(e.target.value)); setPage(1); }}
                    options={[
                      { value: 10, label: '10' },
                      { value: 20, label: '20' },
                      { value: 50, label: '50' }
                    ]}
                  />
                  <Button variant="outline" size="small" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                    Próxima
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bulk Approve Modal */}
      {isAdmin && showBulkApprove && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Aprovar Selecionados</h3>
            <p className="text-gray-600 mb-4">Você está prestes a aprovar <span className="font-semibold">{selectedIds.size}</span> investimento(s).</p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Observações (opcional)</label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy" rows={3} value={approvalNotes} onChange={(e) => setApprovalNotes(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowBulkApprove(false)} disabled={processingBulk}>Cancelar</Button>
              <Button variant="success" onClick={handleBulkApprove} disabled={processingBulk}>{processingBulk ? 'Processando...' : 'Aprovar'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Reject Modal */}
      {isAdmin && showBulkReject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rejeitar Selecionados</h3>
            <p className="text-gray-600 mb-4">Você está prestes a rejeitar <span className="font-semibold">{selectedIds.size}</span> investimento(s).</p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Motivo (obrigatório)</label>
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy" rows={3} value={bulkReason} onChange={(e) => setBulkReason(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setShowBulkReject(false)} disabled={processingBulk}>Cancelar</Button>
              <Button variant="danger" onClick={handleBulkReject} disabled={processingBulk || !bulkReason.trim()}>{processingBulk ? 'Processando...' : 'Rejeitar'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Disbursement Modal */}
      {isAdmin && scheduleOpen && scheduleTarget && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Agendar Desembolso</h3>
            <p className="text-sm text-gray-600 mb-4">Investidor: <span className="font-medium">{scheduleTarget.investor.name}</span> • Valor: <span className="font-medium">{formatCurrency(scheduleTarget.amount)}</span></p>
            <div className="grid grid-cols-1 gap-3 mb-4">
              <Input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />
              <Input type="number" placeholder="Valor do desembolso (R$)" value={scheduleAmount} onChange={(e) => setScheduleAmount(e.target.value)} min="0" step="0.01" />
              <textarea className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy" rows={3} placeholder="Notas (opcional)" value={scheduleNotes} onChange={(e) => setScheduleNotes(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={closeSchedule}>Cancelar</Button>
              <Button variant="primary" onClick={saveSchedule} disabled={!scheduleDate || !scheduleAmount}>Salvar Agendamento</Button>
            </div>
          </div>
        </div>
      )}

      {/* Approval Modal */}
      {showApprovalModal && selectedInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Aprovar Investimento</h3>
            <p className="text-gray-600 mb-4">Tem certeza que deseja aprovar o investimento de <span className="font-semibold">{formatCurrency(selectedInvestment.amount)}</span> por <span className="font-semibold">{selectedInvestment.investor.name}</span>?</p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Observações (opcional)</label>
              <textarea value={approvalNotes} onChange={(e) => setApprovalNotes(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy" rows={3} placeholder="Adicione observações sobre a aprovação..." />
            </div>
            <div className="flex space-x-3">
              <Button variant="secondary" onClick={() => { setShowApprovalModal(false); setSelectedInvestment(null); setApprovalNotes(''); }}>Cancelar</Button>
              <Button variant="success" onClick={handleApproveInvestment}>Aprovar</Button>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Modal */}
      {showRejectionModal && selectedInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rejeitar Investimento</h3>
            <p className="text-gray-600 mb-4">Tem certeza que deseja rejeitar o investimento de <span className="font-semibold">{formatCurrency(selectedInvestment.amount)}</span> por <span className="font-semibold">{selectedInvestment.investor.name}</span>?</p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Motivo da Rejeição *</label>
              <textarea value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy" rows={3} placeholder="Explique o motivo da rejeição..." required />
            </div>
            <div className="flex space-x-3">
              <Button variant="secondary" onClick={() => { setShowRejectionModal(false); setSelectedInvestment(null); setRejectionReason(''); }}>Cancelar</Button>
              <Button variant="danger" onClick={handleRejectInvestment} disabled={!rejectionReason.trim()}>Rejeitar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentManagement; 