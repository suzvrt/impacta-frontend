import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Alert } from '../components/ui/Alert';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { useAuth } from '../components/auth';
import { designSystem } from '../styles/components';
import { projectsApi } from '../services/api';


// Payment methods (placeholder for future payment gateway integration)
const PAYMENT_METHODS = [
  { value: 'pix', label: 'PIX', description: 'Pagamento instantâneo', icon: '💳' },
  { value: 'credit_card', label: 'Cartão de Crédito', description: 'Visa, Mastercard, etc.', icon: '💳' },
  { value: 'bank_transfer', label: 'Transferência Bancária', description: 'TED/DOC', icon: '🏦' },
  { value: 'boleto', label: 'Boleto Bancário', description: 'Pagamento em até 3 dias', icon: '📄' }
];

// Investment terms (removed ROI mentions)
const INVESTMENT_TERMS = [
  { value: '12', label: '12 meses', description: 'Prazo de impacto social' },
  { value: '24', label: '24 meses', description: 'Prazo de impacto social' },
  { value: '36', label: '36 meses', description: 'Prazo de impacto social' },
  { value: '48', label: '48 meses', description: 'Prazo de impacto social' }
];

interface Project {
  id: number;
  name: string;
  description: string;
  totalAmountRequested: number;
  currentAmountRaised: number;
  status: string;
  impactScore: number;
  sdgs: string[];
  beneficiaryCompany: {
    id: number;
    name: string;
    sector: string;
  };
  primaryImageUrl?: string;
  images?: any[];
}

interface InvestmentForm {
  amount: string;
  paymentMethod: string;
  investmentTerm: string;
  acceptTerms: boolean;
  acceptRiskDisclosure: boolean;
  acceptDataProcessing: boolean;
  // Payment-specific fields
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  cardHolderName?: string;
  pixKey?: string;
  pixKeyType?: 'cpf' | 'cnpj' | 'email' | 'phone' | 'random';
}

const InvestmentPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: _user } = useAuth();
  
  // State management
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Form state
  const [form, setForm] = useState<InvestmentForm>({
    amount: '',
    paymentMethod: '',
    investmentTerm: '',
    acceptTerms: false,
    acceptRiskDisclosure: false,
    acceptDataProcessing: false,
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardHolderName: '',
    pixKey: '',
    pixKeyType: 'email'
  });

  // Validation state
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  // Track which quick option is selected (5,10,15,20,25,remaining,custom)
  const [selectedAmountOption, setSelectedAmountOption] = useState<string>('');

  // Dynamic investment amounts based on project data
  const getInvestmentAmounts = () => {
    if (!project) return [];
    
    const remainingAmountRaw = project.totalAmountRequested - project.currentAmountRaised;
    const remainingAmount = Math.max(0, remainingAmountRaw);
    const amounts = [
      { value: '5', label: '5% do projeto', description: formatCurrency((project.totalAmountRequested * 5) / 100) },
      { value: '10', label: '10% do projeto', description: formatCurrency((project.totalAmountRequested * 10) / 100) },
      { value: '15', label: '15% do projeto', description: formatCurrency((project.totalAmountRequested * 15) / 100) },
      { value: '20', label: '20% do projeto', description: formatCurrency((project.totalAmountRequested * 20) / 100) },
      { value: '25', label: '25% do projeto', description: formatCurrency((project.totalAmountRequested * 25) / 100) },
      { value: 'remaining', label: 'Valor restante', description: formatCurrency(remainingAmount) },
      { value: 'custom', label: 'Valor personalizado', description: 'Defina seu valor' }
    ];
    
    return amounts;
  };

  // Load project data
  useEffect(() => {
    const loadProject = async () => {
      try {
        setLoading(true);
        const response = await projectsApi.getById(Number(id));
        
        if (response) {
          const projectData = response.project;
          const companyData = response.company;
          
          // Transform the data to match our interface
          setProject({
            id: projectData.id,
            name: projectData.name,
            description: projectData.description,
            totalAmountRequested: projectData.totalAmountRequested,
            currentAmountRaised: projectData.statistics?.totalRaised || 0,
            status: projectData.status,
            impactScore: projectData.impactScore || 0,
            sdgs: projectData.sdgs || [],
            beneficiaryCompany: {
              id: companyData.id,
              name: companyData.name,
              sector: companyData.sector || ''
            },
            primaryImageUrl: projectData.primaryImageUrl,
            images: projectData.images
          });
        } else {
          setError('Projeto não encontrado');
        }
      } catch (err) {
        setError('Erro ao carregar dados do projeto');
        console.error('Error loading project:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProject();
    }
  }, [id]);

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  // Calculate funding percentage
  const getFundingPercentage = () => {
    if (!project) return 0;
    return Math.round((project.currentAmountRaised / project.totalAmountRequested) * 100);
  };

  // Handle form changes
  const handleFormChange = (field: keyof InvestmentForm, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Handle amount selection
  const handleAmountSelect = (amount: string) => {
    setSelectedAmountOption(amount);
    if (amount === 'custom') {
      setForm(prev => ({ ...prev, amount: '' }));
    } else if (amount === 'remaining') {
      if (project) {
        const remainingAmount = Math.max(0, project.totalAmountRequested - project.currentAmountRaised);
        setForm(prev => ({ ...prev, amount: remainingAmount.toString() }));
      }
    } else {
      // Calculate percentage of total project amount
      if (project) {
        const percentage = parseFloat(amount);
        const calculatedAmount = (project.totalAmountRequested * percentage) / 100;
        setForm(prev => ({ ...prev, amount: calculatedAmount.toString() }));
      }
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!form.amount || parseFloat(form.amount) < 100) {
      errors.amount = 'Valor mínimo de investimento é R$ 100,00';
    }

    if (project) {
      const remainingAmount = Math.max(0, project.totalAmountRequested - project.currentAmountRaised);
      if (parseFloat(form.amount || '0') > remainingAmount) {
        errors.amount = `Valor não pode exceder o restante para meta (${formatCurrency(remainingAmount)})`;
      }
    }

    if (parseFloat(form.amount) > 1000000) {
      errors.amount = 'Valor máximo de investimento é R$ 1.000.000,00';
    }

    if (!form.paymentMethod) {
      errors.paymentMethod = 'Selecione um método de pagamento';
    }

    if (!form.investmentTerm) {
      errors.investmentTerm = 'Selecione o prazo do investimento';
    }

    // Payment method specific validation
    if (form.paymentMethod === 'credit_card') {
      if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length < 13) {
        errors.cardNumber = 'Número do cartão inválido';
      }
      if (!form.cardExpiry || !/^\d{2}\/\d{2}$/.test(form.cardExpiry)) {
        errors.cardExpiry = 'Data de validade inválida (MM/AA)';
      }
      if (!form.cardCvv || form.cardCvv.length < 3) {
        errors.cardCvv = 'CVV inválido';
      }
      if (!form.cardHolderName || form.cardHolderName.trim().length < 3) {
        errors.cardHolderName = 'Nome do titular é obrigatório';
      }
    }

    if (form.paymentMethod === 'pix') {
      if (!form.pixKey || form.pixKey.trim().length < 3) {
        errors.pixKey = 'Chave PIX é obrigatória';
      }
    }

    if (!form.acceptTerms) {
      errors.acceptTerms = 'Você deve aceitar os termos e condições';
    }

    if (!form.acceptRiskDisclosure) {
      errors.acceptRiskDisclosure = 'Você deve aceitar a declaração de risco';
    }

    if (!form.acceptDataProcessing) {
      errors.acceptDataProcessing = 'Você deve aceitar o processamento de dados';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Basic pre-submit check to enable button
  const canSubmit = () => {
    // Required base fields
    const hasAmount = !!form.amount && parseFloat(form.amount) >= 100;
    const hasMethod = !!form.paymentMethod;
    const hasTerm = !!form.investmentTerm;
    const termsOk = form.acceptTerms && form.acceptRiskDisclosure && form.acceptDataProcessing;

    // Per method
    if (form.paymentMethod === 'credit_card') {
      const ccOk = !!form.cardNumber && form.cardNumber.replace(/\s/g, '').length >= 13
        && !!form.cardExpiry && /^\d{2}\/\d{2}$/.test(form.cardExpiry)
        && !!form.cardCvv && form.cardCvv.length >= 3
        && !!form.cardHolderName && form.cardHolderName.trim().length >= 3;
      return hasAmount && hasMethod && hasTerm && termsOk && ccOk && Object.keys(validationErrors).length === 0;
    }
    if (form.paymentMethod === 'pix') {
      const pixOk = !!form.pixKey && form.pixKey.trim().length >= 3;
      return hasAmount && hasMethod && hasTerm && termsOk && pixOk && Object.keys(validationErrors).length === 0;
    }
    // For boleto/bank_transfer minimal check
    return hasAmount && hasMethod && hasTerm && termsOk && Object.keys(validationErrors).length === 0;
  };

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  // Format expiry date
  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      // TODO: Replace with actual payment gateway integration
      // const response = await apiClient.post('/investments', {
      //   projectId: project?.id,
      //   amount: parseFloat(form.amount),
      //   paymentMethod: form.paymentMethod,
      //   investmentTerm: parseInt(form.investmentTerm),
      //   investorId: user?.id,
      //   paymentDetails: {
      //     cardNumber: form.cardNumber,
      //     cardExpiry: form.cardExpiry,
      //     cardCvv: form.cardCvv,
      //     cardHolderName: form.cardHolderName,
      //     pixKey: form.pixKey
      //   }
      // });

      // Simulate payment processing steps
      setSuccess('Processando pagamento...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Validando dados de pagamento...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Conectando com gateway de pagamento...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Pagamento aprovado! Investimento realizado com sucesso! Você será redirecionado para a página de confirmação.');
      
      // Redirect to confirmation page after 3 seconds
      setTimeout(() => {
        navigate(`/projects/${id}/investment-confirmation`);
      }, 3000);

    } catch (err) {
      setError('Erro ao processar pagamento. Verifique os dados e tente novamente.');
      console.error('Error submitting payment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className={designSystem.loading.pageContainer}>
        <LoadingSpinner />
      </div>
    );
  }

  if (!project) {
    return (
      <div className={designSystem.container}>
        <Alert variant="error">
          Projeto não encontrado
        </Alert>
      </div>
    );
  }

  return (
    <div className={designSystem.container}>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className={designSystem.heading.h1}>Investir no Projeto</h1>
        <p className={designSystem.heading.subtitle}>
          Faça parte da transformação social através do investimento de impacto
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Project Summary Card */}
        <div className="lg:col-span-1">
          <Card className={designSystem.card.variants.divino}>
            <div className="space-y-6">
              {/* Project Image */}
              {(project.primaryImageUrl || (project.images && project.images.length > 0)) && (
                <div className="relative">
                  <img 
                    src={project.primaryImageUrl || (project.images && project.images[0]?.url)} 
                    alt={project.name}
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      // Fallback to a placeholder if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop&crop=center';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary">
                      Impact Score: {project.impactScore}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Project Info */}
              <div>
                <h3 className={designSystem.heading.h3}>{project.name}</h3>
                <p className={designSystem.heading.bodyDark}>{project.description}</p>
              </div>

              {/* Company Info */}
              <div className="border-t border-divino-500/20 pt-4">
                <h4 className="text-sm font-semibold text-divino-500 mb-2">Organização Beneficiária</h4>
                <p className="text-sm text-divino-500/80">{project.beneficiaryCompany.name}</p>
                <p className="text-xs text-divino-500/60">{project.beneficiaryCompany.sector}</p>
              </div>

              {/* Funding Progress */}
              <div className="border-t border-divino-500/20 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-divino-500">Progresso do Financiamento</span>
                  <span className="text-sm font-semibold text-divino-500">{getFundingPercentage()}%</span>
                </div>
                <div className={designSystem.progress.bar}>
                  <div 
                    className={designSystem.progress.fill}
                    style={{ width: `${getFundingPercentage()}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-divino-500/60 mt-1">
                  <span>Arrecadado: {formatCurrency(project.currentAmountRaised)}</span>
                  <span>Meta: {formatCurrency(project.totalAmountRequested)}</span>
                </div>
              </div>

              {/* SDGs */}
              {project.sdgs && project.sdgs.length > 0 && (
                <div className="border-t border-divino-500/20 pt-4">
                  <h4 className="text-sm font-semibold text-divino-500 mb-2">ODS Relacionados</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.sdgs.map((sdg, index) => (
                      <Badge key={index} variant="secondary">
                        ODS {sdg}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Investment Form */}
        <div className="lg:col-span-2">
          <Card className={designSystem.card.variants.divino}>
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Investment Amount Section */}
              <div className={designSystem.form.section.container}>
                <div className={designSystem.form.section.header}>
                  <h3 className={designSystem.form.section.title}>Valor do Investimento</h3>
                  <p className={designSystem.form.section.subtitle}>
                    Escolha o valor que deseja investir neste projeto
                  </p>
                </div>

                <div className={designSystem.form.section.content}>
                  {/* Quick Amount Selection */}
                  {/* Remaining to goal chip */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-divino-500/70">Restante para bater a meta</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-divino-500/10 text-divino-600 border border-divino-500/20">
                      {formatCurrency(Math.max(0, project.totalAmountRequested - project.currentAmountRaised))}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6" role="group" aria-label="Selecione o valor do investimento">
                    {getInvestmentAmounts().map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleAmountSelect(option.value)}
                        className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                          selectedAmountOption === option.value
                            ? 'border-divino-500 bg-divino-500/5 text-divino-500'
                            : 'border-divino-500/20 hover:border-divino-500/40 hover:bg-divino-500/5'
                        } ${designSystem.touchOptimization.touchLarge}`}
                        aria-pressed={selectedAmountOption === option.value}
                      >
                        <div className="font-semibold">{option.label}</div>
                        <div className="text-xs text-divino-500/60">{option.description}</div>
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount Input */}
                  <div className={designSystem.form.fieldGroup.base}>
                    <label className={designSystem.form.label.base} htmlFor="custom-amount">
                      Valor Personalizado (R$)
                    </label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="0,00"
                      value={form.amount}
                      onChange={(e) => { setSelectedAmountOption('custom'); handleFormChange('amount', e.target.value); }}
                      error={!!validationErrors.amount}
                      className="text-lg font-semibold"
                      min="100"
                      max="1000000"
                      step="0.01"
                      aria-describedby="amount-hint"
                    />
                    <div id="amount-hint" className="text-xs text-divino-500/60 mt-1">
                      Mínimo {formatCurrency(100)} • Máximo {formatCurrency(1000000)} • Restante {formatCurrency(Math.max(0, project.totalAmountRequested - project.currentAmountRaised))}
                    </div>
                    {validationErrors.amount && (
                      <div className={designSystem.form.error.base} aria-live="polite">
                        <span className={designSystem.form.error.icon}>⚠️</span>
                        <span>{validationErrors.amount}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Payment Method Section */}
              <div className={designSystem.form.section.container}>
                <div className={designSystem.form.section.header}>
                  <h3 className={designSystem.form.section.title}>Método de Pagamento</h3>
                  <p className={designSystem.form.section.subtitle}>
                    Escolha como deseja realizar o pagamento
                  </p>
                </div>

                <div className={designSystem.form.section.content}>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map((method) => (
                      <label
                        key={method.value}
                        className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                          form.paymentMethod === method.value
                            ? 'border-divino-500 bg-divino-500/5'
                            : 'border-divino-500/20 hover:border-divino-500/40 hover:bg-divino-500/5'
                        } ${designSystem.touchOptimization.touchLarge}`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.value}
                          checked={form.paymentMethod === method.value}
                          onChange={(e) => handleFormChange('paymentMethod', e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center space-x-3 flex-1">
                          <span className="text-2xl">{method.icon}</span>
                          <div>
                            <div className="font-semibold text-divino-500">{method.label}</div>
                            <div className="text-sm text-divino-500/70">{method.description}</div>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          form.paymentMethod === method.value
                            ? 'border-divino-500 bg-divino-500'
                            : 'border-divino-500/30'
                        }`}>
                          {form.paymentMethod === method.value && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                  {validationErrors.paymentMethod && (
                    <div className={designSystem.form.error.base}>
                      <span className={designSystem.form.error.icon}>⚠️</span>
                      <span>{validationErrors.paymentMethod}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Specific Fields */}
              {form.paymentMethod === 'credit_card' && (
                <div className={designSystem.form.section.container}>
                  <div className={designSystem.form.section.header}>
                    <h3 className={designSystem.form.section.title}>Dados do Cartão</h3>
                    <p className={designSystem.form.section.subtitle}>
                      Preencha os dados do seu cartão para pagamento
                    </p>
                  </div>
                  <div className={designSystem.form.section.content}>
                    <div className={designSystem.form.fieldGroup.base}>
                      <label className={designSystem.form.label.base}>
                        Número do Cartão (com espaços)
                      </label>
                      <Input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={formatCardNumber(form.cardNumber || '')}
                        onChange={(e) => handleFormChange('cardNumber', e.target.value)}
                        error={!!validationErrors.cardNumber}
                        className="text-lg font-semibold"
                      />
                      {validationErrors.cardNumber && (
                        <div className={designSystem.form.error.base}>
                          <span className={designSystem.form.error.icon}>⚠️</span>
                          <span>{validationErrors.cardNumber}</span>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className={designSystem.form.fieldGroup.base}>
                        <label className={designSystem.form.label.base}>
                          Data de Validade (MM/AA)
                        </label>
                        <Input
                          type="text"
                          placeholder="MM/AA"
                          value={formatExpiryDate(form.cardExpiry || '')}
                          onChange={(e) => handleFormChange('cardExpiry', e.target.value)}
                          error={!!validationErrors.cardExpiry}
                          className="text-lg font-semibold"
                        />
                        {validationErrors.cardExpiry && (
                          <div className={designSystem.form.error.base}>
                            <span className={designSystem.form.error.icon}>⚠️</span>
                            <span>{validationErrors.cardExpiry}</span>
                          </div>
                        )}
                      </div>
                      <div className={designSystem.form.fieldGroup.base}>
                        <label className={designSystem.form.label.base}>
                          CVV
                        </label>
                        <Input
                          type="password"
                          placeholder="123"
                          value={form.cardCvv || ''}
                          onChange={(e) => handleFormChange('cardCvv', e.target.value)}
                          error={!!validationErrors.cardCvv}
                          className="text-lg font-semibold"
                        />
                        {validationErrors.cardCvv && (
                          <div className={designSystem.form.error.base}>
                            <span className={designSystem.form.error.icon}>⚠️</span>
                            <span>{validationErrors.cardCvv}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={designSystem.form.fieldGroup.base}>
                      <label className={designSystem.form.label.base}>
                        Nome do Titular
                      </label>
                      <Input
                        type="text"
                        placeholder="Nome do titular do cartão"
                        value={form.cardHolderName || ''}
                        onChange={(e) => handleFormChange('cardHolderName', e.target.value)}
                        error={!!validationErrors.cardHolderName}
                        className="text-lg font-semibold"
                      />
                      {validationErrors.cardHolderName && (
                        <div className={designSystem.form.error.base}>
                          <span className={designSystem.form.error.icon}>⚠️</span>
                          <span>{validationErrors.cardHolderName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* PIX Specific Fields */}
              {form.paymentMethod === 'pix' && (
                <div className={designSystem.form.section.container}>
                  <div className={designSystem.form.section.header}>
                    <h3 className={designSystem.form.section.title}>Chave PIX</h3>
                    <p className={designSystem.form.section.subtitle}>
                      Insira a chave PIX para realizar o pagamento
                    </p>
                  </div>
                  <div className={designSystem.form.section.content}>
                    <div className={designSystem.form.fieldGroup.base}>
                      <label className={designSystem.form.label.base}>
                        Chave PIX
                      </label>
                      <Input
                        type="text"
                        placeholder="ex: joao.silva@email.com ou 11999999999"
                        value={form.pixKey || ''}
                        onChange={(e) => handleFormChange('pixKey', e.target.value)}
                        error={!!validationErrors.pixKey}
                        className="text-lg font-semibold"
                      />
                      {validationErrors.pixKey && (
                        <div className={designSystem.form.error.base}>
                          <span className={designSystem.form.error.icon}>⚠️</span>
                          <span>{validationErrors.pixKey}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Investment Term Section */}
              <div className={designSystem.form.section.container}>
                <div className={designSystem.form.section.header}>
                  <h3 className={designSystem.form.section.title}>Prazo do Investimento</h3>
                  <p className={designSystem.form.section.subtitle}>
                    Escolha o período de retorno do seu investimento
                  </p>
                </div>

                <div className={designSystem.form.section.content}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {INVESTMENT_TERMS.map((term) => (
                      <label
                        key={term.value}
                        className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                          form.investmentTerm === term.value
                            ? 'border-divino-500 bg-divino-500/5'
                            : 'border-divino-500/20 hover:border-divino-500/40 hover:bg-divino-500/5'
                        } ${designSystem.touchOptimization.touchLarge}`}
                      >
                        <input
                          type="radio"
                          name="investmentTerm"
                          value={term.value}
                          checked={form.investmentTerm === term.value}
                          onChange={(e) => handleFormChange('investmentTerm', e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-divino-500">{term.label}</div>
                          <div className="text-sm text-divino-500/70">{term.description}</div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          form.investmentTerm === term.value
                            ? 'border-divino-500 bg-divino-500'
                            : 'border-divino-500/30'
                        }`}>
                          {form.investmentTerm === term.value && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                  {validationErrors.investmentTerm && (
                    <div className={designSystem.form.error.base}>
                      <span className={designSystem.form.error.icon}>⚠️</span>
                      <span>{validationErrors.investmentTerm}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Investment Summary */}
              {form.amount && form.investmentTerm && (
                <div className={designSystem.form.section.highlighted}>
                  <h4 className="text-lg font-semibold text-divino-500 mb-4">Resumo do Pagamento</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-divino-500/70">Valor do investimento:</span>
                      <span className="font-semibold text-divino-500">{formatCurrency(parseFloat(form.amount))}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-divino-500/70">Método de pagamento:</span>
                      <span className="font-semibold text-divino-500">
                        {PAYMENT_METHODS.find(m => m.value === form.paymentMethod)?.label || 'Não selecionado'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-divino-500/70">Prazo do investimento:</span>
                      <span className="font-semibold text-divino-500">{form.investmentTerm} meses</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-divino-500/70">Impacto social estimado:</span>
                      <span className="font-semibold text-green-600">Alto impacto</span>
                    </div>
                    <div className="border-t border-divino-500/20 pt-3">
                      <div className="flex justify-between">
                        <span className="text-lg font-semibold text-divino-500">Contribuição para o projeto:</span>
                        <span className="text-lg font-bold text-green-600">{((parseFloat(form.amount) / project.totalAmountRequested) * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Terms and Conditions */}
              <div className={designSystem.form.section.container}>
                <div className={designSystem.form.section.header}>
                  <h3 className={designSystem.form.section.title}>Termos e Condições</h3>
                  <p className={designSystem.form.section.subtitle}>
                    Leia e aceite os termos para continuar
                  </p>
                </div>

                <div className={designSystem.form.section.content}>
                  <div className="space-y-4">
                    <label className={designSystem.form.choice.item}>
                      <input
                        type="checkbox"
                        checked={form.acceptTerms}
                        onChange={(e) => handleFormChange('acceptTerms', e.target.checked)}
                        className={designSystem.form.choice.input}
                      />
                      <div className={designSystem.form.choice.content}>
                        <div className={designSystem.form.choice.label}>
                          Aceito os <a href="/terms" target="_blank" className="text-divino-500 hover:underline">Termos e Condições</a> do investimento
                        </div>
                      </div>
                    </label>

                    <label className={designSystem.form.choice.item}>
                      <input
                        type="checkbox"
                        checked={form.acceptRiskDisclosure}
                        onChange={(e) => handleFormChange('acceptRiskDisclosure', e.target.checked)}
                        className={designSystem.form.choice.input}
                      />
                      <div className={designSystem.form.choice.content}>
                        <div className={designSystem.form.choice.label}>
                          Aceito a <a href="/risk-disclosure" target="_blank" className="text-divino-500 hover:underline">Declaração de Risco</a> e entendo que investimentos têm riscos
                        </div>
                      </div>
                    </label>

                    <label className={designSystem.form.choice.item}>
                      <input
                        type="checkbox"
                        checked={form.acceptDataProcessing}
                        onChange={(e) => handleFormChange('acceptDataProcessing', e.target.checked)}
                        className={designSystem.form.choice.input}
                      />
                      <div className={designSystem.form.choice.content}>
                        <div className={designSystem.form.choice.label}>
                          Autorizo o processamento dos meus dados pessoais conforme a <a href="/privacy" target="_blank" className="text-divino-500 hover:underline">Política de Privacidade</a>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Validation errors for checkboxes */}
                  {(validationErrors.acceptTerms || validationErrors.acceptRiskDisclosure || validationErrors.acceptDataProcessing) && (
                    <div className={designSystem.form.error.base}>
                      <span className={designSystem.form.error.icon}>⚠️</span>
                      <span>Você deve aceitar todos os termos para continuar</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Security Notice */}
              <Alert variant="info">
                <div className="flex items-start space-x-3">
                  <span className="text-xl">🔒</span>
                  <div>
                    <h4 className="font-semibold mb-1">Segurança Garantida</h4>
                    <p className="text-sm">
                      Todos os dados de pagamento são processados de forma segura e criptografada. 
                      Não armazenamos informações de cartão de crédito em nossos servidores.
                    </p>
                  </div>
                </div>
              </Alert>

              {/* Form Actions */}
              <div className={designSystem.form.utilities.actions}>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate(`/projects/${id}`)}
                  disabled={submitting}
                  aria-label="Cancelar pagamento"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitting || !canSubmit()}
                  className="min-w-[200px]"
                  aria-label="Confirmar pagamento"
                >
                  {submitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processando Pagamento...</span>
                    </div>
                  ) : (
                    `Pagar ${form.amount ? formatCurrency(parseFloat(form.amount)) : ''}`
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      {/* Success/Error Messages */}
      {/* aria-live region for async status */}
      <div aria-live="polite" aria-atomic="true">
      {success && (
        <Alert variant="success" className="mt-6">
          <div className="flex items-start space-x-3">
            <span className="text-xl">💳</span>
            <div>
              <h4 className="font-semibold mb-1">Status do Pagamento</h4>
              <p className="text-sm">{success}</p>
            </div>
          </div>
        </Alert>
      )}

      {error && (
        <Alert variant="error" className="mt-6">
          <div className="flex items-start space-x-3">
            <span className="text-xl">❌</span>
            <div>
              <h4 className="font-semibold mb-1">Erro no Pagamento</h4>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        </Alert>
      )}
      </div>

      {/* Payment Processing Status */}
      {submitting && (
        <div className="mt-6">
          <Card className={designSystem.card.variants.divino}>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-divino-500/10 rounded-full flex items-center justify-center mx-auto">
                <div className="w-8 h-8 border-2 border-divino-500 border-t-transparent rounded-full animate-spin" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-divino-500 mb-2">Processando Pagamento</h4>
                <p className="text-sm text-divino-500/70">
                  Por favor, aguarde enquanto processamos seu pagamento. 
                  Não feche esta página ou recarregue o navegador.
                </p>
              </div>
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-divino-500 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-divino-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-divino-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InvestmentPage; 