import { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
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
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: Step): boolean => {
    const newErrors: FormErrors = {};

    switch (step) {
      case 'companyInfo':
        if (!validateRequired(formData.name)) {
          newErrors.name = messages.auth.register.validation.nameRequired;
        } else if (!validateMinLength(formData.name, 3)) {
          newErrors.name = messages.auth.register.validation.nameMinLength;
        }

        if (!validateRequired(formData.cnpj)) {
          newErrors.cnpj = messages.auth.register.validation.cnpjRequired;
        } else if (!validateCNPJ(formData.cnpj)) {
          newErrors.cnpj = messages.auth.register.validation.cnpjInvalid;
        }

        if (!validateRequired(formData.description)) {
          newErrors.description = messages.auth.register.validation.descriptionRequired;
        } else if (!validateMinLength(formData.description, 50)) {
          newErrors.description = messages.auth.register.validation.descriptionMinLength;
        }

        if (!validateRequired(formData.foundedAt)) {
          newErrors.foundedAt = messages.auth.register.validation.foundedAtRequired;
        }

        if (formData.website && !validateWebsite(formData.website)) {
          newErrors.website = messages.auth.register.validation.websiteInvalid;
        }
        break;

      case 'organizationDetails':
        if (!validateRequired(formData.category)) {
          newErrors.category = messages.auth.register.validation.categoryRequired;
        }

        if (!validateRequired(formData.region)) {
          newErrors.region = messages.auth.register.validation.regionRequired;
        }

        if (formData.beneficiaries && (isNaN(Number(formData.beneficiaries)) || Number(formData.beneficiaries) < 0)) {
          newErrors.beneficiaries = messages.auth.register.validation.beneficiariesInvalid;
        }

        if (!validateRequired(formData.impactDescription)) {
          newErrors.impactDescription = messages.auth.register.validation.impactDescriptionRequired;
        } else if (!validateMinLength(formData.impactDescription, 100)) {
          newErrors.impactDescription = messages.auth.register.validation.impactDescriptionMinLength;
        }
        break;

      case 'impactFocus':
        if (!validateRequired(formData.primarySdg)) {
          newErrors.primarySdg = messages.auth.register.validation.primarySdgRequired;
        }
        break;

      case 'accountDetails':
        if (!validateRequired(formData.responsibleName)) {
          newErrors.responsibleName = messages.auth.register.validation.responsibleNameRequired;
        } else if (!validateMinLength(formData.responsibleName, 3)) {
          newErrors.responsibleName = messages.auth.register.validation.responsibleNameMinLength;
        }

        if (!validateRequired(formData.email)) {
          newErrors.email = messages.auth.register.validation.emailRequired;
        } else if (!validateEmail(formData.email)) {
          newErrors.email = messages.auth.register.validation.emailInvalid;
        }

        if (!validateRequired(formData.password)) {
          newErrors.password = messages.auth.register.validation.passwordRequired;
        } else {
          const passwordValidation = validatePassword(formData.password);
          if (!passwordValidation.isValid) {
            newErrors.password = messages.auth.register.validation.passwordTooWeak;
          }
        }

        if (!validateRequired(formData.confirmPassword)) {
          newErrors.confirmPassword = messages.auth.register.validation.confirmPasswordRequired;
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = messages.auth.register.validation.passwordMismatch;
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      const nextIndex = currentStepIndex + 1;
      if (nextIndex < STEPS.length) {
        setCurrentStep(STEPS[nextIndex]);
      }
    }
  };

  const handlePrevious = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(STEPS[prevIndex]);
    }
  };

  const handleSubmit = async () => {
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
        {STEPS.map((step, index) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-200 ${
                index <= currentStepIndex
                  ? 'bg-brand-gradient text-white shadow-brand'
                  : 'bg-primary-100 text-primary-400'
              }`}
            >
              {index + 1}
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={`w-6 sm:w-12 h-0.5 mx-1 sm:mx-2 transition-all duration-200 ${
                  index < currentStepIndex ? 'bg-primary-500' : 'bg-primary-200'
                }`}
              />
            )}
          </div>
        ))}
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
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.companyInfo.name} *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder={messages.auth.register.companyInfo.namePlaceholder}
            error={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-error-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.companyInfo.cnpj} *
          </label>
          <Input
            value={formData.cnpj}
            onChange={(e) => handleInputChange('cnpj', e.target.value)}
            placeholder={messages.auth.register.companyInfo.cnpjPlaceholder}
            error={!!errors.cnpj}
            aria-describedby={errors.cnpj ? 'cnpj-error' : undefined}
          />
          {errors.cnpj && (
            <p id="cnpj-error" className="mt-1 text-sm text-error-600">{errors.cnpj}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.companyInfo.description} *
        </label>
        <Textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder={messages.auth.register.companyInfo.descriptionPlaceholder}
          error={!!errors.description}
          rows={4}
          maxLength={500}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        <p className="mt-1 text-sm text-secondary-500">{formData.description.length}/500</p>
        {errors.description && (
          <p id="description-error" className="mt-1 text-sm text-error-600">{errors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.companyInfo.foundedAt} *
          </label>
          <Input
            type="date"
            value={formData.foundedAt}
            onChange={(e) => handleInputChange('foundedAt', e.target.value)}
            error={!!errors.foundedAt}
            aria-describedby={errors.foundedAt ? 'founded-error' : undefined}
          />
          {errors.foundedAt && (
            <p id="founded-error" className="mt-1 text-sm text-error-600">{errors.foundedAt}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.companyInfo.website}
          </label>
          <Input
            type="url"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            placeholder={messages.auth.register.companyInfo.websitePlaceholder}
            error={!!errors.website}
            aria-describedby={errors.website ? 'website-error' : undefined}
          />
          {errors.website && (
            <p id="website-error" className="mt-1 text-sm text-error-600">{errors.website}</p>
          )}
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
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.organizationDetails.category} *
          </label>
          <Select
            options={categoryOptions}
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            placeholder={messages.auth.register.organizationDetails.categoryPlaceholder}
            error={!!errors.category}
            aria-describedby={errors.category ? 'category-error' : undefined}
          />
          {errors.category && (
            <p id="category-error" className="mt-1 text-sm text-error-600">{errors.category}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.organizationDetails.region} *
          </label>
          <Input
            value={formData.region}
            onChange={(e) => handleInputChange('region', e.target.value)}
            placeholder={messages.auth.register.organizationDetails.regionPlaceholder}
            error={!!errors.region}
            aria-describedby={errors.region ? 'region-error' : undefined}
          />
          {errors.region && (
            <p id="region-error" className="mt-1 text-sm text-error-600">{errors.region}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.organizationDetails.beneficiaries}
        </label>
        <Input
          type="number"
          value={formData.beneficiaries}
          onChange={(e) => handleInputChange('beneficiaries', e.target.value)}
          placeholder={messages.auth.register.organizationDetails.beneficiariesPlaceholder}
          error={!!errors.beneficiaries}
          aria-describedby={errors.beneficiaries ? 'beneficiaries-error' : undefined}
        />
        {errors.beneficiaries && (
          <p id="beneficiaries-error" className="mt-1 text-sm text-error-600">{errors.beneficiaries}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.organizationDetails.impactDescription} *
        </label>
        <Textarea
          value={formData.impactDescription}
          onChange={(e) => handleInputChange('impactDescription', e.target.value)}
          placeholder={messages.auth.register.organizationDetails.impactDescriptionPlaceholder}
          error={!!errors.impactDescription}
          rows={6}
          maxLength={1000}
          aria-describedby={errors.impactDescription ? 'impact-error' : undefined}
        />
        <p className="mt-1 text-sm text-secondary-500">{formData.impactDescription.length}/1000</p>
        {errors.impactDescription && (
          <p id="impact-error" className="mt-1 text-sm text-error-600">{errors.impactDescription}</p>
        )}
      </div>
    </div>
  );

  const renderImpactFocusStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.register.steps.impactFocus}
      </h3>
      
      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.impactFocus.primarySdg} *
        </label>
        <Select
          options={sdgOptions}
          value={formData.primarySdg}
          onChange={(e) => handleInputChange('primarySdg', e.target.value)}
          placeholder={messages.auth.register.impactFocus.primarySdgPlaceholder}
          error={!!errors.primarySdg}
          aria-describedby={errors.primarySdg ? 'primary-sdg-error' : undefined}
        />
        {errors.primarySdg && (
          <p id="primary-sdg-error" className="mt-1 text-sm text-error-600">{errors.primarySdg}</p>
        )}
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
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.accountDetails.responsibleName} *
        </label>
        <Input
          value={formData.responsibleName}
          onChange={(e) => handleInputChange('responsibleName', e.target.value)}
          placeholder={messages.auth.register.accountDetails.responsibleNamePlaceholder}
          error={!!errors.responsibleName}
          aria-describedby={errors.responsibleName ? 'responsible-error' : undefined}
        />
        {errors.responsibleName && (
          <p id="responsible-error" className="mt-1 text-sm text-error-600">{errors.responsibleName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.register.accountDetails.email} *
        </label>
        <Input
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder={messages.auth.register.accountDetails.emailPlaceholder}
          error={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-error-600">{errors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.accountDetails.password} *
          </label>
          <Input
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            placeholder={messages.auth.register.accountDetails.passwordPlaceholder}
            error={!!errors.password}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="mt-1 text-sm text-error-600">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.register.accountDetails.confirmPassword} *
          </label>
          <Input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            placeholder={messages.auth.register.accountDetails.confirmPasswordPlaceholder}
            error={!!errors.confirmPassword}
            aria-describedby={errors.confirmPassword ? 'confirm-password-error' : undefined}
          />
          {errors.confirmPassword && (
            <p id="confirm-password-error" className="mt-1 text-sm text-error-600">{errors.confirmPassword}</p>
          )}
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