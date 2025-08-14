import React, { useState, useCallback } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
// import { Alert } from '../ui/Alert';

interface ExternalInvestment {
  id: number;
  fundingSourceName: string;
  fundingSourceType: string;
  amount: string;
  status: string;
  expectedDate: string;
  receivedDate?: string;
  description: string;
  createdAt: string;
}

interface FinancialTrackingProps {
  externalInvestments: ExternalInvestment[];
  onInvestmentUpdate: (updates: any) => void;
}

const FUNDING_SOURCE_TYPES = [
  { value: 'government_grant', label: 'Subvenção Governamental' },
  { value: 'private_foundation', label: 'Fundação Privada' },
  { value: 'crowdfunding', label: 'Crowdfunding' },
  { value: 'angel_investor', label: 'Investidor Anjo' },
  { value: 'bank_loan', label: 'Empréstimo Bancário' },
  { value: 'corporate_sponsorship', label: 'Patrocínio Corporativo' },
  { value: 'other', label: 'Outro' },
];

const INVESTMENT_STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente', color: 'yellow' },
  { value: 'received', label: 'Recebido', color: 'green' },
  { value: 'cancelled', label: 'Cancelado', color: 'red' },
];

const getStatusColor = (status: string) => {
  const statusOption = INVESTMENT_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.color || 'gray';
};

const getStatusLabel = (status: string) => {
  const statusOption = INVESTMENT_STATUS_OPTIONS.find(option => option.value === status);
  return statusOption?.label || status;
};

const getFundingSourceLabel = (type: string) => {
  const sourceOption = FUNDING_SOURCE_TYPES.find(option => option.value === type);
  return sourceOption?.label || type;
};

export const FinancialTracking: React.FC<FinancialTrackingProps> = ({ externalInvestments, onInvestmentUpdate }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingInvestment, setEditingInvestment] = useState<ExternalInvestment | null>(null);
  const [formData, setFormData] = useState({
    fundingSourceName: '',
    fundingSourceType: 'other',
    amount: '',
    expectedDate: '',
    description: '',
  });

  const handleInputChange = useCallback((field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleAddInvestment = useCallback(() => {
    if (!formData.fundingSourceName || !formData.amount || !formData.expectedDate) {
      return;
    }

    const newInvestment = {
      id: Date.now(),
      fundingSourceName: formData.fundingSourceName,
      fundingSourceType: formData.fundingSourceType,
      amount: formData.amount,
      description: formData.description,
      expectedDate: formData.expectedDate,
      status: 'received',
      createdAt: new Date().toISOString(),
    } as ExternalInvestment;

    onInvestmentUpdate(newInvestment);

    setFormData({
      fundingSourceName: '',
      fundingSourceType: 'other',
      amount: '',
      expectedDate: '',
      description: '',
    });
    setShowAddForm(false);
  }, [formData, onInvestmentUpdate]);

  const handleEditInvestment = useCallback((investment: ExternalInvestment) => {
    setEditingInvestment(investment);
    setFormData({
      fundingSourceName: investment.fundingSourceName,
      fundingSourceType: investment.fundingSourceType,
      amount: investment.amount,
      expectedDate: investment.expectedDate.split('T')[0], // Convert to date input format
      description: investment.description,
    });
  }, []);

  const handleUpdateInvestment = useCallback(() => {
    if (!editingInvestment || !formData.fundingSourceName || !formData.amount || !formData.expectedDate) {
      return;
    }

    const updatedInvestment = {
      ...editingInvestment,
      ...formData,
    };

    onInvestmentUpdate(updatedInvestment);

    setEditingInvestment(null);
    setFormData({
      fundingSourceName: '',
      fundingSourceType: 'other',
      amount: '',
      expectedDate: '',
      description: '',
    });
  }, [editingInvestment, formData, onInvestmentUpdate]);

  const handleRemoveInvestment = useCallback((investment: ExternalInvestment) => {
    if (window.confirm(`Tem certeza que deseja remover o investimento "${investment.fundingSourceName}"?`)) {
      onInvestmentUpdate({ ...investment, status: 'cancelled' });
    }
  }, [onInvestmentUpdate]);

  const handleCancel = useCallback(() => {
    setShowAddForm(false);
    setEditingInvestment(null);
    setFormData({
      fundingSourceName: '',
      fundingSourceType: 'other',
      amount: '',
      expectedDate: '',
      description: '',
    });
  }, []);

  const isFormValid = formData.fundingSourceName && formData.amount && formData.expectedDate;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Acompanhamento Financeiro</h2>
        <Button
          variant="primary"
          onClick={() => setShowAddForm(true)}
          disabled={showAddForm || editingInvestment !== null}
        >
          Registrar Contribuição
        </Button>
      </div>

      {/* Add/Edit Form */}
      {(showAddForm || editingInvestment) && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {editingInvestment ? 'Editar Contribuição' : 'Adicionar Nova Contribuição'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                 Fonte *
              </label>
              <input
                type="text"
                value={formData.fundingSourceName}
                onChange={(e) => handleInputChange('fundingSourceName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="Ex: Fundação XYZ"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                 Tipo *
              </label>
              <select
                value={formData.fundingSourceType}
                onChange={(e) => handleInputChange('fundingSourceType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
              >
                {FUNDING_SOURCE_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                 Valor (R$) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="0,00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                 Data de Recebimento *
              </label>
              <input
                type="date"
                value={formData.expectedDate}
                onChange={(e) => handleInputChange('expectedDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                 Descrição
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-navy focus:border-navy"
                placeholder="Descrição detalhada do investimento..."
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button variant="secondary" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={editingInvestment ? handleUpdateInvestment : handleAddInvestment}
              disabled={!isFormValid}
            >
              {editingInvestment ? 'Atualizar' : 'Adicionar'}
            </Button>
          </div>
        </Card>
      )}
      
      <div className="grid gap-6">
        {externalInvestments.length === 0 ? (
          <Card className="p-6">
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhum investimento externo registrado ainda.</p>
              <p className="text-sm text-gray-400 mt-2">
                 Clique em "Registrar Contribuição" para começar.
              </p>
            </div>
          </Card>
        ) : (
          externalInvestments.map((investment) => (
            <Card key={investment.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{investment.fundingSourceName}</h3>
                  <p className="text-gray-600 mt-1">{investment.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={getStatusColor(investment.status) as any}>
                    {getStatusLabel(investment.status)}
                  </Badge>
                  <div className="flex space-x-1">
                    <Button
                      variant="secondary"
                      size="small"
                      onClick={() => handleEditInvestment(investment)}
                      disabled={showAddForm || editingInvestment !== null}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="danger"
                      size="small"
                      onClick={() => handleRemoveInvestment(investment)}
                      disabled={showAddForm || editingInvestment !== null}
                    >
                      Remover
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Tipo de Fonte:</span>
                  <p>{getFundingSourceLabel(investment.fundingSourceType)}</p>
                </div>
                <div>
                  <span className="font-medium">Valor:</span>
                  <p className="font-semibold text-green-600">
                    R$ {parseFloat(investment.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <span className="font-medium">Data Esperada:</span>
                  <p>{new Date(investment.expectedDate).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>
              
              {investment.receivedDate && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="font-medium text-sm text-gray-600">Data de Recebimento:</span>
                  <p className="text-sm text-gray-600">{new Date(investment.receivedDate).toLocaleDateString('pt-BR')}</p>
                </div>
              )}
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">
                  Criado em: {new Date(investment.createdAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}; 