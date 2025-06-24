import React from 'react';
import { AlertModal, useAlertModal } from '../modals';
import { designSystem } from '../../styles/components';

export const AlertModalExamples: React.FC = () => {
  const { modalProps, showSuccess, showError, showWarning, showInfo, showConfirm } = useAlertModal();

  const handleSuccess = () => {
    showSuccess(
      'Operação Realizada!',
      'Sua solicitação foi processada com sucesso. Você receberá uma confirmação por email em breve.'
    );
  };

  const handleError = () => {
    showError(
      'Erro no Sistema',
      'Não foi possível completar a operação. Verifique sua conexão e tente novamente.',
      [
        {
          label: 'Tentar Novamente',
          onClick: () => console.log('Tentando novamente...'),
          variant: 'primary',
          autoClose: true
        },
        {
          label: 'Cancelar',
          onClick: () => console.log('Operação cancelada'),
          variant: 'secondary',
          autoClose: true
        }
      ]
    );
  };

  const handleWarning = () => {
    showWarning(
      'Atenção Necessária',
      'Esta ação pode afetar outros usuários do sistema. Certifique-se de que deseja continuar.'
    );
  };

  const handleInfo = () => {
    showInfo(
      'Informação Importante',
      'O sistema passará por manutenção programada amanhã das 2h às 4h. Algumas funcionalidades podem ficar indisponíveis.'
    );
  };

  const handleConfirm = () => {
    showConfirm(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.',
      () => {
        console.log('Item excluído!');
        // Aqui você colocaria a lógica de exclusão
        showSuccess('Excluído!', 'O item foi removido com sucesso.');
      },
      'Sim, Excluir',
      'Cancelar'
    );
  };

  return (
    <div className="p-8 space-y-8">
      <div className="max-w-4xl mx-auto">
        <h1 className={designSystem.heading.h1}>
          Exemplos de Modal de Alerta
        </h1>
        <p className={`${designSystem.heading.body} mt-4 mb-8`}>
          Demonstração dos diferentes tipos de modal de alerta disponíveis no sistema É Divino.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Success Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md}`}>
            <h3 className={`${designSystem.heading.h4} mb-4 text-green-700`}>
              Sucesso
            </h3>
            <p className={`${designSystem.heading.body} mb-4`}>
              Mostra uma mensagem de confirmação quando uma operação é concluída com sucesso.
            </p>
            <button
              onClick={handleSuccess}
              className={designSystem.button.success}
            >
              Mostrar Sucesso
            </button>
          </div>

          {/* Error Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md}`}>
            <h3 className={`${designSystem.heading.h4} mb-4 text-red-700`}>
              Erro
            </h3>
            <p className={`${designSystem.heading.body} mb-4`}>
              Informa sobre erros do sistema com opções de ação para o usuário.
            </p>
            <button
              onClick={handleError}
              className={designSystem.button.danger}
            >
              Mostrar Erro
            </button>
          </div>

          {/* Warning Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md}`}>
            <h3 className={`${designSystem.heading.h4} mb-4 text-amber-700`}>
              Aviso
            </h3>
            <p className={`${designSystem.heading.body} mb-4`}>
              Alerta o usuário sobre situações que requerem atenção especial.
            </p>
            <button
              onClick={handleWarning}
              className={designSystem.button.warning}
            >
              Mostrar Aviso
            </button>
          </div>

          {/* Info Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md}`}>
            <h3 className={`${designSystem.heading.h4} mb-4 text-blue-700`}>
              Informação
            </h3>
            <p className={`${designSystem.heading.body} mb-4`}>
              Compartilha informações importantes ou atualizações do sistema.
            </p>
            <button
              onClick={handleInfo}
              className={designSystem.button.accent}
            >
              Mostrar Info
            </button>
          </div>

          {/* Confirm Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md}`}>
            <h3 className={`${designSystem.heading.h4} mb-4 text-navy`}>
              🤔 Confirmação
            </h3>
            <p className={`${designSystem.heading.body} mb-4`}>
              Solicita confirmação do usuário antes de executar ações importantes.
            </p>
            <button
              onClick={handleConfirm}
              className={designSystem.button.primary}
            >
              Mostrar Confirmação
            </button>
          </div>

          {/* Code Example */}
          <div className={`${designSystem.card.base} ${designSystem.card.padding.md} bg-gray-50`}>
            <h3 className={`${designSystem.heading.h4} mb-4`}>
              Uso no Código
            </h3>
            <pre className="text-xs bg-white p-3 rounded-lg overflow-x-auto">
{`// Hook approach (recomendado)
const { modalProps, showError } = useAlertModal();

showError('Título', 'Mensagem');

// Render
<AlertModal {...modalProps} />`}
            </pre>
          </div>
        </div>

        {/* Features Section */}
        <div className={`${designSystem.card.base} ${designSystem.card.padding.lg} mt-8`}>
          <h2 className={`${designSystem.heading.h2} mb-6`}>
            Recursos do AlertModal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className={`${designSystem.heading.h4} mb-3`}>Tipos de Alerta:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• <strong>success</strong> - Operações bem-sucedidas</li>
                <li>• <strong>error</strong> - Erros e falhas do sistema</li>
                <li>• <strong>warning</strong> - Avisos e precauções</li>
                <li>• <strong>info</strong> - Informações gerais</li>
                <li>• <strong>confirm</strong> - Confirmações de ação</li>
              </ul>
            </div>
            <div>
              <h4 className={`${designSystem.heading.h4} mb-3`}>Características:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Ícones automáticos por tipo</li>
                <li>• Ações customizáveis</li>
                <li>• Fechamento automático</li>
                <li>• Hook para uso simplificado</li>
                <li>• Acessibilidade integrada</li>
                <li>• Design responsivo</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Render the modal */}
      <AlertModal {...modalProps} />
    </div>
  );
}; 