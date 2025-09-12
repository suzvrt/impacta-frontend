import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Alert } from '../ui/Alert';
import { PasswordChangeForm } from '../auth/PasswordChangeForm';
import { designSystem } from '../../styles/components';
import { authService } from '../../services/authApi';
import type { User, BulkConsentUpdateDto } from '../../interfaces/Auth';

interface ProfileSettingsProps {
  user: User;
  onUserUpdate?: (updatedUser: User) => void;
}

export const ProfileSettings = ({ user, onUserUpdate }: ProfileSettingsProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  
  const [editData, setEditData] = useState({
    name: user.name,
    email: user.email,
  });

  const [consentData, setConsentData] = useState<BulkConsentUpdateDto>({
    termsAccepted: user.termsAccepted,
    privacyPolicyAccepted: user.privacyPolicyAccepted,
    dataProcessingConsent: user.dataProcessingConsent,
    marketingConsent: user.marketingConsent,
  });

  const handleInputChange = (field: string, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handleConsentChange = (field: keyof BulkConsentUpdateDto, value: boolean) => {
    setConsentData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);

      // Here you would typically call an API to update user profile
      // For now, we'll just simulate success
      console.log('Saving profile data:', editData);
      
      setSuccess('Perfil atualizado com sucesso!');
      setIsEditing(false);
      
      // If there's an onUserUpdate callback, call it with updated data
      if (onUserUpdate) {
        onUserUpdate({ ...user, ...editData });
      }
    } catch (err) {
      console.error('Error saving profile:', err);
      setError('Erro ao salvar perfil');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveConsents = async () => {
    try {
      setIsSaving(true);
      setError(null);
      setSuccess(null);

      // Update each consent individually since the API expects ConsentUpdateDto format
      const consentUpdates = [
        { consentType: 'terms' as const, consentGiven: consentData.termsAccepted || false },
        { consentType: 'privacy' as const, consentGiven: consentData.privacyPolicyAccepted || false },
        { consentType: 'data_processing' as const, consentGiven: consentData.dataProcessingConsent || false },
        { consentType: 'marketing' as const, consentGiven: consentData.marketingConsent || false },
      ];

      // Update each consent separately
      for (const update of consentUpdates) {
        await authService.updateConsent(update);
      }
      
      setSuccess('Preferências de privacidade atualizadas com sucesso!');
      
      // Update user data if callback is provided
      if (onUserUpdate) {
        onUserUpdate({ 
          ...user, 
          termsAccepted: consentData.termsAccepted || user.termsAccepted,
          privacyPolicyAccepted: consentData.privacyPolicyAccepted || user.privacyPolicyAccepted,
          dataProcessingConsent: consentData.dataProcessingConsent || user.dataProcessingConsent,
          marketingConsent: consentData.marketingConsent || user.marketingConsent,
        });
      }
    } catch (err) {
      console.error('Error updating consents:', err);
      setError('Erro ao atualizar preferências de privacidade');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData({
      name: user.name,
      email: user.email,
    });
    setError(null);
    setSuccess(null);
  };

  return (
    <div className="space-y-6">
      {/* Profile Information */}
      <Card size="lg">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className={designSystem.heading.h3}>Informações Pessoais</h3>
            <p className={designSystem.heading.body}>
              Gerencie suas informações básicas de perfil
            </p>
          </div>
          <div className="flex gap-2">
            {!isEditing ? (
              <Button
                variant="secondary"
                onClick={() => setIsEditing(true)}
              >
                Editar
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  Cancelar
                </Button>
                <Button
                  variant="primary"
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                >
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            )}
          </div>
        </div>

        {error && (
          <Alert variant="error" title="Erro" className="mb-6">
            {error}
          </Alert>
        )}

        {success && (
          <Alert variant="success" title="Sucesso" className="mb-6">
            {success}
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Nome Completo
            </label>
            {isEditing ? (
              <Input
                value={editData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Seu nome completo"
              />
            ) : (
              <p className={designSystem.heading.body}>{user.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Email
            </label>
            {isEditing ? (
              <Input
                type="email"
                value={editData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="seu@email.com"
              />
            ) : (
              <p className={designSystem.heading.body}>{user.email}</p>
            )}
          </div>
        </div>
      </Card>

      {/* Privacy & Consent Settings */}
      <Card size="lg">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className={designSystem.heading.h3}>Preferências de Privacidade</h3>
            <p className={designSystem.heading.body}>
              Gerencie seus consentimentos e preferências de privacidade
            </p>
          </div>
          <Button
            variant="primary"
            onClick={handleSaveConsents}
            disabled={isSaving}
          >
            {isSaving ? 'Salvando...' : 'Salvar Preferências'}
          </Button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Termos de Uso</h4>
              <p className="text-sm text-secondary-600">
                Aceitar os termos e condições de uso da plataforma
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={consentData.termsAccepted ? 'success' : 'error'}>
                {consentData.termsAccepted ? 'Aceito' : 'Não aceito'}
              </Badge>
              <input
                type="checkbox"
                checked={consentData.termsAccepted || false}
                onChange={(e) => handleConsentChange('termsAccepted', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Política de Privacidade</h4>
              <p className="text-sm text-secondary-600">
                Aceitar a política de privacidade e proteção de dados
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={consentData.privacyPolicyAccepted ? 'success' : 'error'}>
                {consentData.privacyPolicyAccepted ? 'Aceito' : 'Não aceito'}
              </Badge>
              <input
                type="checkbox"
                checked={consentData.privacyPolicyAccepted || false}
                onChange={(e) => handleConsentChange('privacyPolicyAccepted', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Processamento de Dados</h4>
              <p className="text-sm text-secondary-600">
                Permitir o processamento de dados pessoais para funcionalidades da plataforma
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={consentData.dataProcessingConsent ? 'success' : 'error'}>
                {consentData.dataProcessingConsent ? 'Permitido' : 'Não permitido'}
              </Badge>
              <input
                type="checkbox"
                checked={consentData.dataProcessingConsent || false}
                onChange={(e) => handleConsentChange('dataProcessingConsent', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Comunicações de Marketing</h4>
              <p className="text-sm text-secondary-600">
                Receber emails sobre novidades, promoções e atualizações da plataforma
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={consentData.marketingConsent ? 'success' : 'error'}>
                {consentData.marketingConsent ? 'Permitido' : 'Não permitido'}
              </Badge>
              <input
                type="checkbox"
                checked={consentData.marketingConsent || false}
                onChange={(e) => handleConsentChange('marketingConsent', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Account Security */}
      <Card size="lg">
        <div className="mb-6">
          <h3 className={designSystem.heading.h3}>Segurança da Conta</h3>
          <p className={designSystem.heading.body}>
            Gerencie a segurança e verificação da sua conta
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Status da Conta</h4>
              <p className="text-sm text-secondary-600">
                Status de verificação da sua conta
              </p>
            </div>
            <Badge variant={user.isVerified ? 'success' : 'warning'}>
              {user.isVerified ? 'Verificada' : 'Pendente'}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Verificação de Documentos</h4>
              <p className="text-sm text-secondary-600">
                Status da verificação dos seus documentos
              </p>
            </div>
            <Badge variant={
              user.documentVerificationStatus === 'approved' ? 'success' :
              user.documentVerificationStatus === 'rejected' ? 'error' : 'warning'
            }>
              {user.documentVerificationStatus === 'approved' ? 'Aprovado' :
               user.documentVerificationStatus === 'rejected' ? 'Rejeitado' :
               user.documentVerificationStatus === 'in_progress' ? 'Em análise' : 'Pendente'}
            </Badge>
          </div>

          <div className="flex items-center justify-between p-4 border border-primary-200 rounded-lg">
            <div>
              <h4 className="font-medium text-secondary-900">Alterar Senha</h4>
              <p className="text-sm text-secondary-600">
                Atualize sua senha para manter sua conta segura
              </p>
            </div>
            <Button 
              variant="outline" 
              size="small"
              onClick={() => setShowPasswordForm(!showPasswordForm)}
            >
              {showPasswordForm ? 'Ocultar' : 'Alterar Senha'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Password Change Form */}
      {showPasswordForm && (
        <PasswordChangeForm 
          onSuccess={() => setShowPasswordForm(false)}
          onCancel={() => setShowPasswordForm(false)}
          showCancel={true}
        />
      )}
    </div>
  );
}; 