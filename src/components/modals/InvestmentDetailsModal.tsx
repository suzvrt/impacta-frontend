import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { designSystem } from '../../styles/components';

export interface InvestmentDetailsData {
  id: number;
  projectName: string;
  amount: number;
  date: string;
  status: 'active' | 'completed' | 'pending';
  paymentMethod: 'pix' | 'credit_card' | 'bank_transfer' | 'boleto';
  maskedPayment: string; // e.g., "•••• 1234" or PIX key masked
  transactionId?: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: InvestmentDetailsData | null;
}

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

export const InvestmentDetailsModal: React.FC<Props> = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      active: 'success' as const,
      completed: 'info' as const,
      pending: 'warning' as const
    };
    const variant = statusClasses[status as keyof typeof statusClasses] || 'info';
    return <Badge variant={variant}>{status}</Badge>;
  };

  const paymentLabel = {
    pix: 'PIX',
    credit_card: 'Cartão de Crédito',
    bank_transfer: 'Transferência Bancária',
    boleto: 'Boleto'
  }[data.paymentMethod];

  return (
    <div className={`${designSystem.modal.overlay} ${designSystem.microInteractions.modalBackdrop}`} role="dialog" aria-modal="true" aria-labelledby="inv-title">
      <div className={`${designSystem.modal.content} ${designSystem.microInteractions.modalContent}`}>
        <div className={designSystem.modal.header}>
          <h2 id="inv-title" className={designSystem.modal.title}>Detalhes do Investimento</h2>
          <button className={designSystem.modal.closeButton} onClick={onClose} aria-label="Fechar modal">
            ✕
          </button>
        </div>
        <div className={designSystem.modal.body}>
          <Card className={designSystem.card.variants.impacta}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-impacta-500/70">Projeto</p>
                  <p className="text-impacta-500 font-semibold">{data.projectName}</p>
                </div>
                {getStatusBadge(data.status)}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-impacta-500/70">Valor</p>
                  <p className="font-semibold text-impacta-500">{formatCurrency(data.amount)}</p>
                </div>
                <div>
                  <p className="text-sm text-impacta-500/70">Data</p>
                  <p className="font-semibold text-impacta-500">{formatDate(data.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-impacta-500/70">Método</p>
                  <p className="font-semibold text-impacta-500">{paymentLabel}</p>
                </div>
                <div>
                  <p className="text-sm text-impacta-500/70">Pagamento</p>
                  <p className="font-semibold text-impacta-500">{data.maskedPayment}</p>
                </div>
              </div>

              {data.transactionId && (
                <div>
                  <p className="text-sm text-impacta-500/70">ID da Transação</p>
                  <p className="font-mono text-sm bg-impacta-500/5 inline-block px-2 py-1 rounded">
                    {data.transactionId}
                  </p>
                </div>
              )}
            </div>
          </Card>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Button variant="primary" disabled aria-label="Baixar recibo em PDF">Baixar Recibo (em breve)</Button>
            <Button variant="outline" onClick={onClose} aria-label="Fechar">Fechar</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentDetailsModal;
