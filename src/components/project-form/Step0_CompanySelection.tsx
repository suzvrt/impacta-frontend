import React, { memo, useState, useEffect } from 'react';
import { designSystem } from '../../styles/components';
import { useProjectFormStore } from '../../stores/project-form-store';
import { ValidatedSelect } from '../ui/ValidatedSelect';
import { Button } from '../ui/Button';
import { tokenManager } from '../../services/authApi';
import { API_CONFIG } from '../../config/api';

interface Step0CompanySelectionProps {
  onNext: () => void;
  onBack: () => void;
}

interface Company {
  id: number;
  name: string;
  cnpj: string;
  location: string;
}

const Step0_CompanySelection = memo(({ onNext, onBack }: Step0CompanySelectionProps) => {
  const { formData, updateFormField, setTouchedStep } = useProjectFormStore();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is admin
  const isAdmin = React.useMemo(() => {
    const user = tokenManager.getUserData();
    const adminStatus = user?.role === 'admin' || user?.role === 'super_admin';
    console.log('Step0_CompanySelection: isAdmin check:', { user, adminStatus });
    return adminStatus;
  }, []);

  // Log component mount
  React.useEffect(() => {
    console.log('Step0_CompanySelection: Component mounted');
  }, []);

  // Fetch companies on component mount
  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const url = `${API_CONFIG.baseURL}/beneficiary-companies/for-selection`;
        console.log('Step0_CompanySelection: Fetching companies from:', url);
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        console.log('Step0_CompanySelection: Response status:', response.status);
        console.log('Step0_CompanySelection: Response headers:', response.headers);
        
        if (!response.ok) {
          throw new Error(`Erro ao carregar empresas: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Step0_CompanySelection: Received data:', data);
        setCompanies(data);
      } catch (err) {
        console.error('Error fetching companies:', err);
        setError('Erro ao carregar lista de empresas. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    if (isAdmin) {
      fetchCompanies();
    }
  }, [isAdmin]);

  const handleCompanyChange = (value: string) => {
    console.log('Step0_CompanySelection: handleCompanyChange called with value:', value);
    const companyId = value ? parseInt(value, 10) : undefined;
    console.log('Step0_CompanySelection: parsed company_id:', companyId);
    updateFormField('company_id', companyId);
    // Mark step as touched when user interacts with it
    setTouchedStep(0, true);
  };

  const handleNext = () => {
    console.log('Step0_CompanySelection: handleNext called, company_id:', formData.company_id);
    console.log('Step0_CompanySelection: formData:', formData);
    console.log('Step0_CompanySelection: companies loaded:', companies.length);
    
    if (!formData.company_id) {
      console.log('Step0_CompanySelection: No company selected, setting error');
      setError('Selecione uma empresa responsável pelo projeto');
      return;
    }
    
    // Clear any previous errors
    setError(null);
    
    console.log('Step0_CompanySelection: Company selected, calling onNext');
    try {
      onNext();
      console.log('Step0_CompanySelection: onNext called successfully');
    } catch (error) {
      console.error('Step0_CompanySelection: Error calling onNext:', error);
    }
  };

  // If user is not admin, don't render this step
  if (!isAdmin) {
    return null;
  }

  const companyOptions = companies.map(company => ({
    value: company.id.toString(),
    label: `${company.name} - ${company.cnpj} (${company.location})`
  }));

  return (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        Vincular Empresa Responsável
      </h3>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-blue-800">
              Seleção de Empresa Responsável
            </h4>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Como administrador, você deve selecionar qual empresa beneficiária será responsável por este projeto.
                O projeto será criado e associado à empresa selecionada.
              </p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-navy"></div>
          <span className="ml-3 text-gray-600">Carregando empresas...</span>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Erro</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ValidatedSelect
          label="Empresa Responsável"
          name="company_id"
          value={formData.company_id?.toString() || ''}
          options={companyOptions}
          placeholder="Selecione uma empresa beneficiária"
          required
          error={error || undefined}
          helperText="Escolha a empresa que será responsável por este projeto"
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleCompanyChange(e.target.value)}
          disabled={loading}
        />
      )}

      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="px-6 py-2"
        >
          Voltar
        </Button>
        <Button
          variant="primary"
          onClick={handleNext}
          disabled={!formData.company_id || loading}
          className="px-6 py-2"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
});

Step0_CompanySelection.displayName = 'Step0_CompanySelection';

export default Step0_CompanySelection;
