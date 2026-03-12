import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { NavigationHeader } from '../components/common/NavigationHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Alert } from '../components/ui/Alert';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { designSystem } from '../styles/components';


interface InvestmentConfirmation {
  id: string;
  projectId: number;
  projectName: string;
  amount: number;
  paymentMethod: string;
  investmentTerm: number;
  socialImpact: string;
  status: 'pending' | 'confirmed' | 'processing';
  transactionId: string;
  createdAt: string;
  estimatedImpactDate: string;
}

const InvestmentConfirmation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [confirmation, setConfirmation] = useState<InvestmentConfirmation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);

  // Load confirmation data
  useEffect(() => {
    const loadConfirmation = async () => {
      try {
        setLoading(true);
        
        // TODO: Replace with actual API call
        // const response = await apiClient.get(`/investments/confirmation/${id}`);
        // setConfirmation(response.data);
        
        // Mock data for development
        const mockConfirmation: InvestmentConfirmation = {
          id: searchParams.get('investmentId') || 'INV-2024-001',
          projectId: Number(id),
          projectName: 'Projeto de Energia Solar Comunitária',
          amount: 5000,
          paymentMethod: 'pix',
          investmentTerm: 24,
          socialImpact: 'Redução de 50% na emissão de CO2 por ano',
          status: 'confirmed',
          transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          createdAt: new Date().toISOString(),
          estimatedImpactDate: new Date(Date.now() + 24 * 30 * 24 * 60 * 60 * 1000).toISOString()
        };
        
        setConfirmation(mockConfirmation);
      } catch (err) {
        setError('Erro ao carregar confirmação do investimento');
        console.error('Error loading confirmation:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadConfirmation();
    }
  }, [id, searchParams]);

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Get payment method label
  const getPaymentMethodLabel = (method: string) => {
    const methods: Record<string, string> = {
      pix: 'PIX',
      credit_card: 'Cartão de Crédito',
      bank_transfer: 'Transferência Bancária',
      boleto: 'Boleto Bancário'
    };
    return methods[method] || method;
  };

  // Get status badge variant
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'processing': return 'warning';
      case 'pending': return 'info';
      default: return 'info';
    }
  };

  // Get status label
  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      confirmed: 'Confirmado',
      processing: 'Processando',
      pending: 'Pendente'
    };
    return labels[status] || status;
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    try {
      setShareError(null);
      const shareData = {
        title: 'Investimento Confirmado - Impacta Brasil',
        text: `Acabei de investir no projeto "${confirmation?.projectName}" pela Impacta Brasil!` ,
        url: window.location.href
      };
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        setShareError('Link copiado para a área de transferência!');
        setTimeout(() => setShareError(null), 2000);
      }
    } catch (err: any) {
      setShareError('Não foi possível compartilhar agora.');
      setTimeout(() => setShareError(null), 2500);
    }
  };

  if (loading) {
    return (
      <div className={designSystem.loading.pageContainer}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !confirmation) {
    return (
      <div className={designSystem.container}>
        <NavigationHeader showBack />
        <Alert variant="error">
          {error || 'Confirmação não encontrada'}
        </Alert>
      </div>
    );
  }

  return (
    <div className={designSystem.container}>
      {/* Navigation Header */}
      <NavigationHeader 
        showBack 
        actions={[
          {
            label: 'Ver Projeto',
            variant: 'outline' as const,
            onClick: () => navigate(`/projects/${confirmation.projectId}`)
          }
        ]}
      />

      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden>
          <span className="text-3xl">✅</span>
        </div>
        <h1 className={designSystem.heading.h1}>Investimento Confirmado!</h1>
        <p className={designSystem.heading.subtitle}>
          Obrigado por investir em impacto social. Seu pagamento foi processado com sucesso.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Investment Details Card */}
        <div>
          <Card className={designSystem.card.variants.impacta}>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className={designSystem.heading.h3}>Detalhes do Investimento</h3>
                <Badge variant={getStatusVariant(confirmation.status)}>
                  {getStatusLabel(confirmation.status)}
                </Badge>
              </div>

              {/* Project Info */}
              <div className="border-b border-impacta-500/20 pb-4">
                <h4 className="text-sm font-semibold text-impacta-500 mb-2">Projeto</h4>
                <p className="text-lg font-medium text-impacta-500">{confirmation.projectName}</p>
              </div>

              {/* Investment Amount */}
              <div className="border-b border-impacta-500/20 pb-4">
                <h4 className="text-sm font-semibold text-impacta-500 mb-2">Valor</h4>
                <p className="text-2xl font-bold text-impacta-500">{formatCurrency(confirmation.amount)}</p>
              </div>

              {/* Payment Method */}
              <div className="border-b border-impacta-500/20 pb-4">
                <h4 className="text-sm font-semibold text-impacta-500 mb-2">Método de Pagamento</h4>
                <p className="text-lg text-impacta-500">{getPaymentMethodLabel(confirmation.paymentMethod)}</p>
              </div>

              {/* Impact */}
              <div className="border-b border-impacta-500/20 pb-4">
                <h4 className="text-sm font-semibold text-impacta-500 mb-2">Impacto Social</h4>
                <p className="text-lg text-impacta-500">{confirmation.socialImpact}</p>
                <p className="text-sm text-impacta-500/70">
                  Data estimada: {formatDate(confirmation.estimatedImpactDate)}
                </p>
              </div>

              {/* Transaction ID */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-impacta-500">ID da Transação</h4>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-mono text-impacta-500/80 bg-impacta-500/5 p-2 rounded select-all">
                    {confirmation.transactionId}
                  </p>
                  <Button
                    variant="outline"
                    size="small"
                    onClick={() => handleCopy(confirmation.transactionId)}
                    aria-label="Copiar ID da transação"
                  >
                    {copied ? 'Copiado!' : 'Copiar'}
                  </Button>
                </div>
                <div>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={() => navigate('/investor/dashboard')}
                  >
                    Baixar Recibo (PDF)
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Next Steps / Share / Support */}
        <div className="space-y-6">
          <Card className={designSystem.card.variants.impacta}>
            <div className="space-y-6">
              <h3 className={designSystem.heading.h3}>Próximos Passos</h3>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-impacta-500 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-impacta-500 mb-1">Confirmação por Email</h4>
                  <p className="text-sm text-impacta-500/70">
                    Você receberá um email com os detalhes do investimento e o recibo.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-impacta-500 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-impacta-500 mb-1">Acompanhe o Projeto</h4>
                  <p className="text-sm text-impacta-500/70">
                    Veja o progresso do projeto e suas atualizações no seu dashboard.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-impacta-500 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-impacta-500 mb-1">Relatórios Periódicos</h4>
                  <p className="text-sm text-impacta-500/70">
                    Receba relatórios de impacto e resultados do projeto.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Share section */}
          <Card className={designSystem.card.variants.impacta}>
            <div className="space-y-3">
              <h3 className={designSystem.heading.h4}>Compartilhar</h3>
              <p className="text-sm text-impacta-500/70">Conte para seus amigos sobre este investimento de impacto.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="primary" onClick={handleShare} aria-label="Compartilhar">
                  Compartilhar Agora
                </Button>
                <Button variant="outline" onClick={() => handleCopy(window.location.href)} aria-label="Copiar link">
                  Copiar Link
                </Button>
              </div>
              {shareError && (
                <p className="text-xs text-impacta-500/70">{shareError}</p>
              )}
            </div>
          </Card>

          {/* Support Card */}
          <Card className={designSystem.card.variants.impacta}>
            <div className="space-y-4">
              <h3 className={designSystem.heading.h4}>Precisa de Ajuda?</h3>
              <p className="text-sm text-impacta-500/70">
                Nossa equipe está disponível para ajudar com qualquer dúvida sobre seu investimento.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-xl" aria-hidden>📧</span>
                  <div>
                    <p className="text-sm font-medium text-impacta-500">Email</p>
                    <p className="text-sm text-impacta-500/70">suporte@impactabrasil.org</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-xl" aria-hidden>📞</span>
                  <div>
                    <p className="text-sm font-medium text-impacta-500">Telefone</p>
                    <p className="text-sm text-impacta-500/70">(11) 99999-9999</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-xl" aria-hidden>💬</span>
                  <div>
                    <p className="text-sm font-medium text-impacta-500">Chat</p>
                    <p className="text-sm text-impacta-500/70">Disponível 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button
          variant="primary"
          onClick={() => navigate('/investor/dashboard')}
          className="flex-1"
          aria-label="Ir para o dashboard"
        >
          Ir para o Dashboard
        </Button>
        
        <Button
          variant="secondary"
          onClick={() => navigate(`/projects/${confirmation.projectId}`)}
          className="flex-1"
          aria-label="Ver projeto"
        >
          Ver Projeto
        </Button>
        
        <Button
          variant="outline"
          onClick={() => navigate('/projects')}
          className="flex-1"
          aria-label="Explorar outros projetos"
        >
          Explorar Outros Projetos
        </Button>
      </div>

      {/* Additional Information */}
      <div className="mt-8">
        <Alert variant="info">
          <div className="flex items-start space-x-3">
            <span className="text-xl" aria-hidden>ℹ️</span>
            <div>
              <h4 className="font-semibold mb-1">Informações Importantes</h4>
              <ul className="text-sm space-y-1">
                <li>• Guarde o ID da transação para referência futura</li>
                <li>• O impacto social pode variar conforme o desempenho do projeto</li>
                <li>• Você receberá atualizações regulares sobre o progresso</li>
                <li>• Em caso de dúvidas, entre em contato com nosso suporte</li>
              </ul>
            </div>
          </div>
        </Alert>
      </div>
    </div>
  );
};

export default InvestmentConfirmation; 