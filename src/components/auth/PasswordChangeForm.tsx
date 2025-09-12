import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Alert } from '../ui/Alert';
import { Card } from '../ui/Card';
import { designSystem } from '../../styles/components';
import { authService } from '../../services/authApi';

interface PasswordChangeFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  showCancel?: boolean;
  className?: string;
}

export const PasswordChangeForm = ({ 
  onSuccess, 
  onCancel, 
  showCancel = false,
  className = ''
}: PasswordChangeFormProps) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.currentPassword.trim()) {
      errors.currentPassword = 'Senha atual é obrigatória';
    }

    if (!formData.newPassword.trim()) {
      errors.newPassword = 'Nova senha é obrigatória';
    } else if (formData.newPassword.length < 6) {
      errors.newPassword = 'A nova senha deve ter pelo menos 6 caracteres';
    } else if (formData.newPassword.length < 8) {
      // Show warning but don't block submission
      console.warn('Password is less than 8 characters - consider using a stronger password');
    }

    if (!formData.confirmPassword.trim()) {
      errors.confirmPassword = 'Confirmação de senha é obrigatória';
    } else if (formData.newPassword !== formData.confirmPassword) {
      errors.confirmPassword = 'As senhas não coincidem';
    }

    if (formData.currentPassword === formData.newPassword) {
      errors.newPassword = 'A nova senha deve ser diferente da senha atual';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear validation error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      setSuccess(null);

      await authService.changePassword(
        formData.currentPassword,
        formData.newPassword
      );

      setSuccess('Senha alterada com sucesso!');
      
      // Reset form
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      // Call success callback after a short delay
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 1500);
      }
    } catch (err: any) {
      console.error('Error changing password:', err);
      
      // Handle specific error messages from the backend
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 400) {
        setError('Senha atual incorreta');
      } else if (err.response?.status === 401) {
        setError('Sessão expirada. Faça login novamente.');
      } else {
        setError('Erro ao alterar senha. Tente novamente.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setError(null);
    setSuccess(null);
    setValidationErrors({});
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <Card size="lg" className={className}>
      <div className="mb-6">
        <h3 className={designSystem.heading.h3}>Alteração de Senha</h3>
        <p className={designSystem.heading.body}>
          Mantenha sua conta segura com uma senha forte
        </p>
      </div>

      {error && (
        <Alert variant="error" title="Erro" className="mb-4">
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" title="Sucesso" className="mb-4">
          {success}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Senha Atual
          </label>
          <Input
            type="password"
            value={formData.currentPassword}
            onChange={(e) => handleInputChange('currentPassword', e.target.value)}
            placeholder="Digite sua senha atual"
            error={!!validationErrors.currentPassword}
            disabled={isLoading}
          />
          {validationErrors.currentPassword && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.currentPassword}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Nova Senha
          </label>
          <Input
            type="password"
            value={formData.newPassword}
            onChange={(e) => handleInputChange('newPassword', e.target.value)}
            placeholder="Digite sua nova senha"
            error={!!validationErrors.newPassword}
            disabled={isLoading}
          />
          {validationErrors.newPassword && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.newPassword}</p>
          )}
          <p className="text-xs text-secondary-500 mt-1">
            Mínimo 6 caracteres (recomendamos 8+ com letras maiúsculas, minúsculas e números)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Confirmar Nova Senha
          </label>
          <Input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            placeholder="Confirme sua nova senha"
            error={!!validationErrors.confirmPassword}
            disabled={isLoading}
          />
          {validationErrors.confirmPassword && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.confirmPassword}</p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? 'Alterando...' : 'Alterar Senha'}
          </Button>
          
          {showCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};
