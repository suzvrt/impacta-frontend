import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Alert } from '../components/ui/Alert';
import { useAuth } from '../components/auth';
import { useInvestments } from '../hooks/useInvestments';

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

  const isAdmin = user?.role === 'super_admin';

  useEffect(() => {
    if (projectId) {
      loadProjectData();
      loadInvestments();
    }
  }, [projectId]);

  const loadProjectData = async () => {
    try {
      // This would be replaced with actual API call
      // const response = await api.get(`/projects/${projectId}`);
      // setProject(response.data);
      
      // Mock data for now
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

  const handleApproveInvestment = async () => {
    if (!selectedInvestment) return;

    try {
      const updatedInvestment = await approveInvestment(selectedInvestment.id, approvalNotes);
      
      // Update local state
      setInvestments(prev => prev.map(inv => 
        inv.id === selectedInvestment.id ? updatedInvestment : inv
      ));
      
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
      
      // Update local state
      setInvestments(prev => prev.map(inv => 
        inv.id === selectedInvestment.id ? updatedInvestment : inv
      ));
      
      setShowRejectionModal(false);
      setSelectedInvestment(null);
      setRejectionReason('');
    } catch (err: any) {
      console.error('Error rejecting investment:', err);
    }
  };

  const getTotalFunded = () => {
    return investments
      .filter(inv => inv.status === 'approved')
      .reduce((total, inv) => total + parseFloat(inv.amount), 0);
  };

  const getFundingPercentage = () => {
    if (!project) return 0;
    const totalFunded = getTotalFunded();
    const totalRequested = parseFloat(project.totalAmountRequested);
    return totalRequested > 0 ? (totalFunded / totalRequested) * 100 : 0;
  };

  if (isLoading || isLoadingProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader showBack />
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
        <NavigationHeader showBack />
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
      <NavigationHeader showBack />
      
      <div className="container mx-auto px-4 py-8">
        {/* Project Header */}
        {project && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Gerenciamento de Investimentos
            </h1>
            <p className="text-gray-600 mb-4">
              Projeto: <span className="font-semibold">{project.name}</span>
            </p>
            
            {/* Funding Progress */}
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Valor Solicitado
                  </h3>
                  <p className="text-2xl font-bold text-navy">
                    {formatCurrency(project.totalAmountRequested)}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Valor Captado
                  </h3>
                  <p className="text-2xl font-bold text-green-600">
                    {formatCurrency(getTotalFunded().toString())}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Progresso
                  </h3>
                  <p className="text-2xl font-bold text-blue-600">
                    {getFundingPercentage().toFixed(1)}%
                  </p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${getFundingPercentage()}%` }}
                  />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Investments List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Investimentos ({investments.length})
            </h2>
            {isAdmin && (
              <div className="flex space-x-2">
                <Button variant="secondary" size="small">
                  Exportar Relatório
                </Button>
              </div>
            )}
          </div>

          {investments.length === 0 ? (
            <Card className="p-6">
              <div className="text-center py-8">
                <p className="text-gray-500">Nenhum investimento registrado ainda.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Os investimentos aparecerão aqui quando forem criados.
                </p>
              </div>
            </Card>
          ) : (
            <div className="grid gap-6">
              {investments.map((investment) => (
                <Card key={investment.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {investment.investor.name}
                        </h3>
                        <Badge variant={getStatusColor(investment.status) as any}>
                          {getStatusLabel(investment.status)}
                        </Badge>
                      </div>
                      
                      {investment.investorCompany && (
                        <p className="text-gray-600 mb-2">
                          {investment.investorCompany.name}
                        </p>
                      )}
                      
                      <p className="text-sm text-gray-500">
                        {investment.investor.email}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">
                        {formatCurrency(investment.amount)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {INVESTMENT_TYPE_LABELS[investment.type as keyof typeof INVESTMENT_TYPE_LABELS]}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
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
                  </div>
                  
                  {investment.notes && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium text-gray-700">Observações:</span>
                      <p className="text-gray-600 mt-1">{investment.notes}</p>
                    </div>
                  )}
                  
                  {investment.rejectionReason && (
                    <div className="mb-4 p-3 bg-red-50 rounded-lg">
                      <span className="font-medium text-red-700">Motivo da Rejeição:</span>
                      <p className="text-red-600 mt-1">{investment.rejectionReason}</p>
                    </div>
                  )}
                  
                  {investment.approvedAt && (
                    <div className="mb-4 p-3 bg-green-50 rounded-lg">
                      <span className="font-medium text-green-700">Aprovado em:</span>
                      <p className="text-green-600 mt-1">
                        {formatDate(investment.approvedAt)}
                        {investment.approver && ` por ${investment.approver.name}`}
                      </p>
                    </div>
                  )}
                  
                  {/* Admin Actions */}
                  {isAdmin && investment.status === 'pending' && (
                    <div className="flex space-x-3 pt-4 border-t border-gray-200">
                      <Button
                        variant="success"
                        size="small"
                        onClick={() => {
                          setSelectedInvestment(investment);
                          setShowApprovalModal(true);
                        }}
                      >
                        Aprovar
                      </Button>
                      <Button
                        variant="danger"
                        size="small"
                        onClick={() => {
                          setSelectedInvestment(investment);
                          setShowRejectionModal(true);
                        }}
                      >
                        Rejeitar
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Approval Modal */}
      {showApprovalModal && selectedInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Aprovar Investimento
            </h3>
            <p className="text-gray-600 mb-4">
              Tem certeza que deseja aprovar o investimento de{' '}
              <span className="font-semibold">{formatCurrency(selectedInvestment.amount)}</span>{' '}
              por <span className="font-semibold">{selectedInvestment.investor.name}</span>?
            </p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observações (opcional)
              </label>
              <textarea
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy"
                rows={3}
                placeholder="Adicione observações sobre a aprovação..."
              />
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={() => {
                  setShowApprovalModal(false);
                  setSelectedInvestment(null);
                  setApprovalNotes('');
                }}
              >
                Cancelar
              </Button>
              <Button variant="success" onClick={handleApproveInvestment}>
                Aprovar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Modal */}
      {showRejectionModal && selectedInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Rejeitar Investimento
            </h3>
            <p className="text-gray-600 mb-4">
              Tem certeza que deseja rejeitar o investimento de{' '}
              <span className="font-semibold">{formatCurrency(selectedInvestment.amount)}</span>{' '}
              por <span className="font-semibold">{selectedInvestment.investor.name}</span>?
            </p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motivo da Rejeição *
              </label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-navy focus:border-navy"
                rows={3}
                placeholder="Explique o motivo da rejeição..."
                required
              />
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={() => {
                  setShowRejectionModal(false);
                  setSelectedInvestment(null);
                  setRejectionReason('');
                }}
              >
                Cancelar
              </Button>
              <Button 
                variant="danger" 
                onClick={handleRejectInvestment}
                disabled={!rejectionReason.trim()}
              >
                Rejeitar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentManagement; 