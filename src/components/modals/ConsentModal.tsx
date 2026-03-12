import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../ui';
import { authService } from '../../services/authApi';
import type { BulkConsentUpdateDto, ConsentStatus } from '../../interfaces/Auth';
import { messages } from '../../i18n/messages';

interface ConsentModalProps {
  isOpen: boolean;
  missingConsents: string[];
  onConsentComplete: (consentStatus: ConsentStatus) => void;
  onClose: () => void;
}

interface ConsentFormData {
  termsAccepted: boolean;
  privacyPolicyAccepted: boolean;
  dataProcessingConsent: boolean;
  marketingConsent: boolean;
}

const CONSENT_LABELS = {
  terms: 'Termos de Uso',
  privacy_policy: 'Política de Privacidade',
  data_processing: 'Processamento de Dados',
  marketing: 'Comunicações de Marketing'
};

const CONSENT_DESCRIPTIONS = {
  terms: 'Aceito os termos de uso da plataforma Impacta Brasil e concordo com as condições estabelecidas.',
  privacy_policy: 'Aceito a política de privacidade e concordo com o tratamento dos meus dados pessoais conforme descrito.',
  data_processing: 'Autorizo o processamento dos meus dados pessoais para os fins descritos na política de privacidade.',
  marketing: 'Aceito receber comunicações de marketing, newsletters e atualizações sobre a plataforma (opcional).'
};

export const ConsentModal = ({ isOpen, missingConsents, onConsentComplete, onClose }: ConsentModalProps) => {
  const [consentData, setConsentData] = useState<ConsentFormData>({
    termsAccepted: false,
    privacyPolicyAccepted: false,
    dataProcessingConsent: false,
    marketingConsent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConsentChange = (field: keyof ConsentFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setConsentData(prev => ({
      ...prev,
      [field]: e.target.checked
    }));
  };

  const validateRequiredConsents = (): boolean => {
    const requiredFields = ['termsAccepted', 'privacyPolicyAccepted', 'dataProcessingConsent'];
    return requiredFields.every(field => {
      const consentKey = field.replace('Accepted', '').replace('Consent', '');
      const mappedKey = consentKey === 'dataProcessing' ? 'data_processing' : 
                       consentKey === 'privacyPolicy' ? 'privacy_policy' : 
                       consentKey;
      
      return !missingConsents.includes(mappedKey) || consentData[field as keyof ConsentFormData];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateRequiredConsents()) {
      setError('Por favor, aceite todos os consentimentos obrigatórios.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const updateData: BulkConsentUpdateDto = {
        termsVersion: '1.0',
        privacyPolicyVersion: '1.0'
      };

      // Only include consents that were missing
      if (missingConsents.includes('terms')) {
        updateData.termsAccepted = consentData.termsAccepted;
      }
      if (missingConsents.includes('privacy_policy')) {
        updateData.privacyPolicyAccepted = consentData.privacyPolicyAccepted;
      }
      if (missingConsents.includes('data_processing')) {
        updateData.dataProcessingConsent = consentData.dataProcessingConsent;
      }
      if (missingConsents.includes('marketing')) {
        updateData.marketingConsent = consentData.marketingConsent;
      }

      await authService.updateBulkConsent(updateData);
      
      // Get updated consent status
      const updatedConsentStatus = await authService.getConsentStatus();
      
      onConsentComplete(updatedConsentStatus);
    } catch (err) {
      console.error('Erro ao atualizar consentimentos:', err);
      setError('Erro ao salvar consentimentos. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderConsentField = (consentKey: string, field: keyof ConsentFormData, isRequired: boolean = true) => {
    if (!missingConsents.includes(consentKey)) return null;

    return (
      <div key={consentKey} className="bg-white border border-primary-200 rounded-xl p-6 space-y-4 shadow-sm">
        <div className="flex items-start space-x-4">
          <input
            type="checkbox"
            id={field}
            checked={consentData[field]}
            onChange={handleConsentChange(field)}
            className="mt-1 h-5 w-5 rounded border-primary-300 text-primary-600 focus:ring-primary-500 focus:ring-offset-0"
            required={isRequired}
          />
          <div className="flex-1">
            <label htmlFor={field} className="block font-semibold text-primary-900 mb-3 text-lg">
              {CONSENT_LABELS[consentKey as keyof typeof CONSENT_LABELS]}
              {isRequired && <span className="text-error-500 ml-1">*</span>}
            </label>
            <p className="text-primary-700 leading-relaxed">
              {CONSENT_DESCRIPTIONS[consentKey as keyof typeof CONSENT_DESCRIPTIONS]}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const requiredConsentsValid = validateRequiredConsents();

  return createPortal(
    <div className="fixed inset-0 z-[9999] overflow-y-auto bg-primary-900/50 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8">
        {/* Modal Content */}
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-primary-200 px-6 sm:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="pr-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-primary-900 mb-2">
                  Consentimentos LGPD
                </h2>
                <p className="text-primary-700 text-lg">
                  Para continuar, precisamos do seu consentimento para processar seus dados
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 p-2 text-primary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                aria-label="Fechar modal"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(95vh-200px)]">
            <form onSubmit={handleSubmit} className="px-6 sm:px-8 py-6 space-y-8">
              {error && (
                <div className="p-4 bg-error-50 border border-error-200 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-error-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <p className="text-error-700 font-medium">{error}</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {renderConsentField('terms', 'termsAccepted')}
                {renderConsentField('privacy_policy', 'privacyPolicyAccepted')}
                {renderConsentField('data_processing', 'dataProcessingConsent')}
                {renderConsentField('marketing', 'marketingConsent', false)}
              </div>

              <div className="bg-primary-50 rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <svg className="w-6 h-6 text-primary-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-primary-900 mb-2 text-lg">{messages.consent.lgpdRights}</h4>
                    <p className="text-primary-700 leading-relaxed">
                      Você pode retirar seu consentimento a qualquer momento, solicitar acesso aos seus dados, 
                      correção ou exclusão através do menu de configurações da sua conta.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-6 border-t border-primary-200">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={!requiredConsentsValid || isSubmitting}
                  className="w-full sm:w-auto px-8 py-3"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Salvando...</span>
                    </div>
                  ) : (
                    'Confirmar Consentimentos'
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}; 