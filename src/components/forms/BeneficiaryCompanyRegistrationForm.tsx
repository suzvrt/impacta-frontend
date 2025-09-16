import { useCallback, useMemo, useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ValidatedInput, ValidatedSelect } from '../ui';
import { Alert } from '../ui/Alert';
import { PageLoader } from '../common/PageLoader';
import { messages } from '../../i18n/messages';
import { designSystem } from '../../styles/components';
import { registrationApi } from '../../services/api';
import { 
  validateRequired, 
  validateEmail, 
  validateCNPJ, 
  validatePassword, 
  validateWebsite,
  validateMinLength,
  formatCNPJ 
} from '../../utils/validation';

interface FormData {
  // Company basic info
  name: string;
  cnpj: string;
  description: string;
  foundedAt: string;
  website: string;
  
  // Organization details
  category: string;
  region: string;
  beneficiaries: string;
  impactDescription: string;
  
  // Impact focus
  primarySdg: string;
  secondarySdgs: string[];
  
  // Account details
  email: string;
  password: string;
  confirmPassword: string;
  responsibleName: string;
}

interface FormErrors {
  [key: string]: string;
}

interface Props {
  onSuccess?: () => void;
}

const STEPS = [
  'companyInfo',
  'organizationDetails', 
  'impactFocus',
  'accountDetails'
] as const;

type Step = typeof STEPS[number];

export const BeneficiaryCompanyRegistrationForm = ({ onSuccess }: Props) => {
  const [currentStep, setCurrentStep] = useState<Step>('companyInfo');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    cnpj: '',
    description: '',
    foundedAt: '',
    website: '',
    category: '',
    region: '',
    beneficiaries: '',
    impactDescription: '',
    primarySdg: '',
    secondarySdgs: [],
    email: '',
    password: '',
    confirmPassword: '',
    responsibleName: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const initialTouchedSteps: Record<Step, boolean> = useMemo(() => ({
    companyInfo: false,
    organizationDetails: false,
    impactFocus: false,
    accountDetails: false,
  }), []);
  const [touchedSteps, setTouchedSteps] = useState<Record<Step, boolean>>(initialTouchedSteps);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isLastStep = currentStepIndex === STEPS.length - 1;
  const isFirstStep = currentStepIndex === 0;

  // Options for selects
  const categoryOptions = [
    { value: 'ngo', label: messages.auth.register.categories.ngo },
    { value: 'social_enterprise', label: messages.auth.register.categories.social_enterprise },
    { value: 'cooperative', label: messages.auth.register.categories.cooperative },
    { value: 'other', label: messages.auth.register.categories.other }
  ];

  const sdgOptions = Array.from({ length: 17 }, (_, i) => ({
    value: (i + 1).toString(),
    label: messages.auth.register.sdgs[(i + 1) as keyof typeof messages.auth.register.sdgs]
  }));

  const handleInputChange = (field: keyof FormData, value: string | string[]) => {
    if (field === 'cnpj' && typeof value === 'string') {
      value = formatCNPJ(value);
    }
    
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Mark field as touched on interaction
    if (!touched[String(field)]) {
      setTouched(prev => ({ ...prev, [String(field)]: true }));
    }
  };

  const setStepTouched = useCallback((step: Step) => {
    setTouchedSteps(prev => ({ ...prev, [step]: true }));
  }, []);

  // Pure validators used for field-level and step-level checks
  const getFieldError = useCallback((field: keyof FormData): string => {
    switch (field) {
      case 'name':
        if (!validateRequired(formData.name)) return messages.auth.register.validation.nameRequired;
        if (!validateMinLength(formData.name, 3)) return messages.auth.register.validation.nameMinLength;
        return '';
      case 'cnpj':
        if (!validateRequired(formData.cnpj)) return messages.auth.register.validation.cnpjRequired;
        if (!validateCNPJ(formData.cnpj)) return messages.auth.register.validation.cnpjInvalid;
        return '';
      case 'description':
        if (!validateRequired(formData.description)) return messages.auth.register.validation.descriptionRequired;
        if (!validateMinLength(formData.description, 50)) return messages.auth.register.validation.descriptionMinLength;
        return '';
      case 'foundedAt':
        if (!validateRequired(formData.foundedAt)) return messages.auth.register.validation.foundedAtRequired;
        return '';
      case 'website':
        if (formData.website && !validateWebsite(formData.website)) return messages.auth.register.validation.websiteInvalid;
        return '';
      case 'category':
        if (!validateRequired(formData.category)) return messages.auth.register.validation.categoryRequired;
        return '';
      case 'region':
        if (!validateRequired(formData.region)) return messages.auth.register.validation.regionRequired;
        return '';
      case 'beneficiaries': {
        if (formData.beneficiaries && (isNaN(Number(formData.beneficiaries)) || Number(formData.beneficiaries) < 0)) {
          return messages.auth.register.validation.beneficiariesInvalid;
        }
        return '';
      }
      case 'impactDescription':
        if (!validateRequired(formData.impactDescription)) return messages.auth.register.validation.impactDescriptionRequired;
        if (!validateMinLength(formData.impactDescription, 100)) return messages.auth.register.validation.impactDescriptionMinLength;
        return '';
      case 'primarySdg':
        if (!validateRequired(formData.primarySdg)) return messages.auth.register.validation.primarySdgRequired;
        return '';
      case 'responsibleName':
        if (!validateRequired(formData.responsibleName)) return messages.auth.register.validation.responsibleNameRequired;
        if (!validateMinLength(formData.responsibleName, 3)) return messages.auth.register.validation.responsibleNameMinLength;
        return '';
      case 'email':
        if (!validateRequired(formData.email)) return messages.auth.register.validation.emailRequired;
        if (!validateEmail(formData.email)) return messages.auth.register.validation.emailInvalid;
        return '';
      case 'password': {
        if (!validateRequired(formData.password)) return messages.auth.register.validation.passwordRequired;
        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.isValid) return messages.auth.register.validation.passwordTooWeak;
        return '';
      }
      case 'confirmPassword':
        if (!validateRequired(formData.confirmPassword)) return messages.auth.register.validation.confirmPasswordRequired;
        if (formData.password !== formData.confirmPassword) return messages.auth.register.validation.passwordMismatch;
        return '';
      default:
        return '';
    }
  }, [formData]);

  const validateCurrentStepFields = useCallback((step: Step): FormErrors => {
    const newErrors: FormErrors = {};
    switch (step) {
      case 'companyInfo': {
        ['name','cnpj','description','foundedAt','website'].forEach((f) => {
          const err = getFieldError(f as keyof FormData);
          if (err) newErrors[f] = err;
        });
        break;
      }
      case 'organizationDetails': {
        ['category','region','beneficiaries','impactDescription'].forEach((f) => {
          const err = getFieldError(f as keyof FormData);
          if (err) newErrors[f] = err;
        });
        break;
      }
      case 'impactFocus': {
        ['primarySdg'].forEach((f) => {
          const err = getFieldError(f as keyof FormData);
          if (err) newErrors[f] = err;
        });
        break;
      }
      case 'accountDetails': {
        ['responsibleName','email','password','confirmPassword'].forEach((f) => {
          const err = getFieldError(f as keyof FormData);
          if (err) newErrors[f] = err;
        });
        break;
      }
    }
    return newErrors;
  }, [getFieldError]);

  const validateStep = (step: Step): boolean => {
    const newErrors = validateCurrentStepFields(step);
    setErrors(prev => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldBlur = (field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [String(field)]: true }));
    const err = getFieldError(field);
    setErrors(prev => ({ ...prev, [String(field)]: err }));
  };

  const handleNext = () => {
    setStepTouched(currentStep);
    if (validateStep(currentStep)) {
      const nextIndex = currentStepIndex + 1;
      if (nextIndex < STEPS.length) {
        const nextStep = STEPS[nextIndex];
        setCurrentStep(nextStep);
        setStepTouched(nextStep);
      }
    }
  };

  const handlePrevious = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      const prevStep = STEPS[prevIndex];
      setCurrentStep(prevStep);
      setStepTouched(prevStep);
    }
  };

  const handleSubmit = async () => {
    setStepTouched(currentStep);
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Prepare data for API call
      const registrationData = {
        // Company basic info
        name: formData.name,
        cnpj: formData.cnpj,
        description: formData.description,
        foundedAt: formData.foundedAt,
        website: formData.website || undefined,
        
        // Organization details
        category: formData.category,
        region: formData.region,
        beneficiaries: formData.beneficiaries || undefined,
        impactDescription: formData.impactDescription,
        
        // Impact focus
        primarySdg: formData.primarySdg,
        secondarySdgs: formData.secondarySdgs,
        
        // Account details
        email: formData.email,
        password: formData.password,
        responsibleName: formData.responsibleName,
      };

      await registrationApi.registerBeneficiaryCompany(registrationData);
      
      // Handle success
      onSuccess?.();
    } catch (error) {
      let errorMessage = 'Erro ao cadastrar empresa. Tente novamente.';
      
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string }; status?: number } };
        if (axiosError.response?.data?.message) {
          errorMessage = axiosError.response.data.message;
        } else if (axiosError.response?.status === 409) {
          errorMessage = 'E-mail ou CNPJ já estão cadastrados no sistema.';
        } else if (axiosError.response?.status === 400) {
          errorMessage = 'Dados inválidos. Verifique as informações e tente novamente.';
        }
      }
      
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepStatus = useMemo(() => {
    const status: Record<Step, 'neutral' | 'valid' | 'invalid' | 'current'> = {
      companyInfo: 'neutral',
      organizationDetails: 'neutral',
      impactFocus: 'neutral',
      accountDetails: 'neutral'
    };
    STEPS.forEach((step) => {
      if (step === currentStep) {
        status[step] = 'current';
        return;
      }
      if (!touchedSteps[step]) {
        status[step] = 'neutral';
        return;
      }
      const errs = validateCurrentStepFields(step);
      status[step] = Object.keys(errs).length === 0 ? 'valid' : 'invalid';
    });
    return status;
  }, [currentStep, touchedSteps, validateCurrentStepFields]);

  const renderStepIndicator = () => (
    <div className="mb-8">
      {/* Current Step Label */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-primary-900">
          {messages.auth.register.steps[currentStep]}
        </h3>
        <p className="text-sm text-primary-600 mt-1">
          Passo {currentStepIndex + 1} de {STEPS.length}
        </p>
      </div>
      
      {/* Step Indicators */}
      <div className="flex items-center justify-center px-4">
        {STEPS.map((step, index) => {
          const status = stepStatus[step];
          const isLast = index === STEPS.length - 1;
          const baseCircle = 'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-200';
          const circleClass =
            status === 'current' ? 'bg-primary-600 text-white shadow-brand' :
            status === 'valid' ? 'bg-green-500 text-white shadow-brand' :
            status === 'invalid' ? 'bg-error-500 text-white shadow-brand' :
            'bg-primary-100 text-primary-400';
          const connectorClass =
            status === 'valid' ? 'bg-green-500' :
            status === 'invalid' ? 'bg-error-500' :
            index < currentStepIndex ? 'bg-primary-500' : 'bg-primary-200';
          const label = status === 'valid' ? '✓' : status === 'invalid' ? '!' : (index + 1);
          return (
            <div key={step} className="flex items-center" title={messages.auth.register.steps[step]}>
              <div className={`${baseCircle} ${circleClass}`}>
                {label}
              </div>
              {!isLast && (
                <div className={`w-6 sm:w-12 h-0.5 mx-1 sm:mx-2 transition-all duration-200 ${connectorClass}`} />
              )}
            </div>
          );
        })}
      </div>
      {/* Step help */}
      <div className="text-center mt-3 text-xs text-secondary-600">
        Etapas não visitadas ficam em cinza; erros aparecem apenas após interação na etapa.
      </div>
    </div>
  );

  const renderCompanyInfoStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.register.steps.companyInfo}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <ValidatedInput
            label={messages.auth.register.companyInfo.name + ' *'}
            name="name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            placeholder={messages.auth.register.companyInfo.namePlaceholder}
            error={touched['name'] ? (errors.name || '') : ''}
            minLength={3}
            showCharCount
          />
        </div>

        <div>
          <ValidatedInput
            label={messages.auth.register.companyInfo.cnpj + ' *'}
            name="cnpj"
            value={formData.cnpj}
            onChange={(e) => handleInputChange('cnpj', e.target.value)}
            onBlur={() => handleFieldBlur('cnpj')}
            placeholder={messages.auth.register.companyInfo.cnpjPlaceholder}
            error={touched['cnpj'] ? (errors.cnpj || '') : ''}
          />
        </div>
      </div>

      <div>
        <ValidatedInput
          label={messages.auth.register.companyInfo.description + ' *'}
          name="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          onBlur={() => handleFieldBlur('description')}
          placeholder={messages.auth.register.companyInfo.descriptionPlaceholder}
          error={touched['description'] ? (errors.description || '') : ''}
          rows={4}
          maxLength={500}
          minLength={50}
          type="textarea"
          showCharCount
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <ValidatedInput
            label={messages.auth.register.companyInfo.foundedAt + ' *'}
            name="foundedAt"
            type="date"
            value={formData.foundedAt}
            onChange={(e) => handleInputChange('foundedAt', e.target.value)}
            onBlur={() => handleFieldBlur('foundedAt')}
            error={touched['foundedAt'] ? (errors.foundedAt || '') : ''}
          />
        </div>

        <div>
          <ValidatedInput
            label={messages.auth.register.companyInfo.website}
            name="website"
            type="url"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            onBlur={() => handleFieldBlur('website')}
            placeholder={messages.auth.register.companyInfo.websitePlaceholder}
            error={touched['website'] ? (errors.website || '') : ''}
          />
        </div>
      </div>
    </div>
  );

  const renderOrganizationDetailsStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.register.steps.organizationDetails}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <ValidatedSelect
            label={messages.auth.register.organizationDetails.category + ' *'}
            name="category"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            onBlur={() => handleFieldBlur('category')}
            placeholder={messages.auth.register.organizationDetails.categoryPlaceholder}
            options={categoryOptions}
            error={touched['category'] ? (errors.category || '') : ''}
          />
        </div>

        <div>
          <ValidatedInput
            label={messages.auth.register.organizationDetails.region + ' *'}
            name="region"
            value={formData.region}
            onChange={(e) => handleInputChange('region', e.target.value)}
            onBlur={() => handleFieldBlur('region')}
            placeholder={messages.auth.register.organizationDetails.regionPlaceholder}
            error={touched['region'] ? (errors.region || '') : ''}
          />
        </div>
      </div>

      <div>
        <ValidatedInput
          label={messages.auth.register.organizationDetails.beneficiaries}
          name="beneficiaries"
          type="number"
          value={formData.beneficiaries}
          onChange={(e) => handleInputChange('beneficiaries', e.target.value)}
          onBlur={() => handleFieldBlur('beneficiaries')}
          placeholder={messages.auth.register.organizationDetails.beneficiariesPlaceholder}
          error={touched['beneficiaries'] ? (errors.beneficiaries || '') : ''}
        />
      </div>

      <div>
        <ValidatedInput
          label={messages.auth.register.organizationDetails.impactDescription + ' *'}
          name="impactDescription"
          value={formData.impactDescription}
          onChange={(e) => handleInputChange('impactDescription', e.target.value)}
          onBlur={() => handleFieldBlur('impactDescription')}
          placeholder={messages.auth.register.organizationDetails.impactDescriptionPlaceholder}
          error={touched['impactDescription'] ? (errors.impactDescription || '') : ''}
          rows={6}
          maxLength={1000}
          minLength={100}
          type="textarea"
          showCharCount
        />
      </div>
    </div>
  );

  const renderImpactFocusStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.register.steps.impactFocus}
      </h3>
      
      <div>
        <ValidatedSelect
          label={messages.auth.register.impactFocus.primarySdg + ' *'}
          name="primarySdg"
          value={formData.primarySdg}
          onChange={(e) => handleInputChange('primarySdg', e.target.value)}
          onBlur={() => handleFieldBlur('primarySdg')}
          placeholder={messages.auth.register.impactFocus.primarySdgPlaceholder}
          options={sdgOptions}
          error={touched['primarySdg'] ? (errors.primarySdg || '') : ''}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.impactFocus.secondarySdgs}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto border border-primary-200 rounded-xl p-4">
          {sdgOptions.map((sdg) => (
            <label key={sdg.value} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.secondarySdgs.includes(sdg.value)}
                onChange={(e) => {
                  const currentSdgs = formData.secondarySdgs;
                  const newSdgs = e.target.checked
                    ? [...currentSdgs, sdg.value]
                    : currentSdgs.filter(s => s !== sdg.value);
                  handleInputChange('secondarySdgs', newSdgs);
                }}
                disabled={sdg.value === formData.primarySdg}
                className="w-4 h-4 text-primary-600 border-primary-300 rounded focus:ring-primary-500"
              />
              <span className={`text-sm ${sdg.value === formData.primarySdg ? 'text-secondary-400' : 'text-primary-900'}`}>
                {sdg.label}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-secondary-600">
          O ODS principal não pode ser selecionado como secundário
        </p>
      </div>
    </div>
  );

  const renderAccountDetailsStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.register.steps.accountDetails}
      </h3>
      
      <div>
        <ValidatedInput
          label={messages.auth.register.accountDetails.responsibleName + ' *'}
          name="responsibleName"
          value={formData.responsibleName}
          onChange={(e) => handleInputChange('responsibleName', e.target.value)}
          onBlur={() => handleFieldBlur('responsibleName')}
          placeholder={messages.auth.register.accountDetails.responsibleNamePlaceholder}
          error={touched['responsibleName'] ? (errors.responsibleName || '') : ''}
          minLength={3}
          showCharCount
        />
      </div>

      <div>
        <ValidatedInput
          label={messages.auth.register.accountDetails.email + ' *'}
          name="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          onBlur={() => handleFieldBlur('email')}
          placeholder={messages.auth.register.accountDetails.emailPlaceholder}
          error={touched['email'] ? (errors.email || '') : ''}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <ValidatedInput
            label={messages.auth.register.accountDetails.password + ' *'}
            name="password"
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            onBlur={() => handleFieldBlur('password')}
            placeholder={messages.auth.register.accountDetails.passwordPlaceholder}
            error={touched['password'] ? (errors.password || '') : ''}
          />
        </div>

        <div>
          <ValidatedInput
            label={messages.auth.register.accountDetails.confirmPassword + ' *'}
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            onBlur={() => handleFieldBlur('confirmPassword')}
            placeholder={messages.auth.register.accountDetails.confirmPasswordPlaceholder}
            error={touched['confirmPassword'] ? (errors.confirmPassword || '') : ''}
          />
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'companyInfo':
        return renderCompanyInfoStep();
      case 'organizationDetails':
        return renderOrganizationDetailsStep();
      case 'impactFocus':
        return renderImpactFocusStep();
      case 'accountDetails':
        return renderAccountDetailsStep();
      default:
        return null;
    }
  };

  return (
    <>
      <Card className="max-w-4xl mx-auto">
        {renderStepIndicator()}
        
        {submitError && (
          <Alert variant="error" className="mb-6">
            {submitError}
          </Alert>
        )}

        {renderCurrentStep()}

        <div className="flex flex-col sm:flex-row gap-4 justify-between mt-8 pt-6 border-t border-primary-200">
          <Button
            variant="secondary"
            onClick={handlePrevious}
            disabled={isFirstStep}
            className={isFirstStep ? 'invisible' : ''}
          >
            {messages.auth.register.buttons.previous}
          </Button>

          <div className="flex gap-4">
            {isLastStep ? (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="min-w-[180px]"
              >
                {isSubmitting ? messages.auth.register.buttons.registering : messages.auth.register.buttons.register}
              </Button>
            ) : (
              <Button onClick={handleNext}>
                {messages.auth.register.buttons.next}
              </Button>
            )}
          </div>
        </div>
      </Card>
      {isSubmitting && <PageLoader variant="overlay" message="Registrando..." />}
    </>
  );
}; 