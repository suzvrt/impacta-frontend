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
  formatCNPJ,
  validatePhone,
  validateZipCode
} from '../../utils/validation';

interface FormData {
  // Company basic info
  name: string;
  cnpj: string;
  description: string;
  foundedAt: string;
  website: string;
  
  // Institutional details
  legalStructure: string;
  sector: string;
  phone: string;
  companyEmail: string;
  zipCode: string;
  streetAddress: string;
  city: string;
  state: string;
  country: string;
  
  // Investment preferences
  donationAreas: string[];
  preferredRegions: string[];
  preferredStates: string[];
  preferredSdgs: string[];
  preferredSectors: string[];
  minimumDonationAmount: string;
  maximumDonationAmount: string;
  annualDonationBudget: string;
  donationFrequency: string;
  isPublicProfile: boolean;
  profileVisibility: string;
  
  // Account details
  email: string;
  password: string;
  confirmPassword: string;
  responsibleName: string;
  position: string;
  department: string;
  responsiblePhone: string;
}

interface FormErrors {
  [key: string]: string;
}

interface Props {
  onSuccess?: () => void;
}

const STEPS = [
  'companyInfo',
  'institutionalDetails', 
  'investmentPreferences',
  'accountDetails'
] as const;

type Step = typeof STEPS[number];

export const InvestorCompanyRegistrationForm = ({ onSuccess }: Props) => {
  const [currentStep, setCurrentStep] = useState<Step>('companyInfo');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    cnpj: '',
    description: '',
    foundedAt: '',
    website: '',
    legalStructure: '',
    sector: '',
    phone: '',
    companyEmail: '',
    zipCode: '',
    streetAddress: '',
    city: '',
    state: '',
    country: 'Brasil',
    donationAreas: [],
    preferredRegions: [],
    preferredStates: [],
    preferredSdgs: [],
    preferredSectors: [],
    minimumDonationAmount: '',
    maximumDonationAmount: '',
    annualDonationBudget: '',
    donationFrequency: 'flexible',
    isPublicProfile: true,
    profileVisibility: 'public',
    email: '',
    password: '',
    confirmPassword: '',
    responsibleName: '',
    position: '',
    department: '',
    responsiblePhone: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isLastStep = currentStepIndex === STEPS.length - 1;
  const isFirstStep = currentStepIndex === 0;

  // Options for selects
  const legalStructureOptions = [
    { value: 'corporation', label: messages.auth.registerInvestor.legalStructures.corporation },
    { value: 'llc', label: messages.auth.registerInvestor.legalStructures.llc },
    { value: 'foundation', label: messages.auth.registerInvestor.legalStructures.foundation },
    { value: 'association', label: messages.auth.registerInvestor.legalStructures.association },
    { value: 'cooperative', label: messages.auth.registerInvestor.legalStructures.cooperative },
    { value: 'other', label: messages.auth.registerInvestor.legalStructures.other }
  ];

  const donationFrequencyOptions = Object.entries(messages.auth.registerInvestor.donationFrequencies).map(([key, label]) => ({
    value: key,
    label
  }));

  const profileVisibilityOptions = Object.entries(messages.auth.registerInvestor.profileVisibilities).map(([key, label]) => ({
    value: key,
    label
  }));

  const brazilianStates = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  const handleInputChange = (field: keyof FormData, value: string | string[] | boolean) => {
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
          newErrors.name = messages.auth.registerInvestor.validation.nameRequired;
        } else if (!validateMinLength(formData.name, 3)) {
          newErrors.name = messages.auth.registerInvestor.validation.nameMinLength;
        }

        if (!validateRequired(formData.cnpj)) {
          newErrors.cnpj = messages.auth.registerInvestor.validation.cnpjRequired;
        } else if (!validateCNPJ(formData.cnpj)) {
          newErrors.cnpj = messages.auth.registerInvestor.validation.cnpjInvalid;
        }

        if (!validateRequired(formData.description)) {
          newErrors.description = messages.auth.registerInvestor.validation.descriptionRequired;
        } else if (!validateMinLength(formData.description, 50)) {
          newErrors.description = messages.auth.registerInvestor.validation.descriptionMinLength;
        }

        if (!validateRequired(formData.foundedAt)) {
          newErrors.foundedAt = messages.auth.registerInvestor.validation.foundedAtRequired;
        }

        if (formData.website && !validateWebsite(formData.website)) {
          newErrors.website = messages.auth.registerInvestor.validation.websiteInvalid;
        }
        break;

      case 'institutionalDetails':
        if (!validateRequired(formData.legalStructure)) {
          newErrors.legalStructure = messages.auth.registerInvestor.validation.legalStructureRequired;
        }

        if (!validateRequired(formData.sector)) {
          newErrors.sector = messages.auth.registerInvestor.validation.sectorRequired;
        }

        if (!validateRequired(formData.phone)) {
          newErrors.phone = messages.auth.registerInvestor.validation.phoneRequired;
        } else if (!validatePhone(formData.phone)) {
          newErrors.phone = messages.auth.registerInvestor.validation.phoneInvalid;
        }

        if (!validateRequired(formData.companyEmail)) {
          newErrors.companyEmail = messages.auth.registerInvestor.validation.companyEmailRequired;
        } else if (!validateEmail(formData.companyEmail)) {
          newErrors.companyEmail = messages.auth.registerInvestor.validation.companyEmailInvalid;
        }

        if (!validateRequired(formData.zipCode)) {
          newErrors.zipCode = messages.auth.registerInvestor.validation.zipCodeRequired;
        } else if (!validateZipCode(formData.zipCode)) {
          newErrors.zipCode = messages.auth.registerInvestor.validation.zipCodeInvalid;
        }

        if (!validateRequired(formData.streetAddress)) {
          newErrors.streetAddress = messages.auth.registerInvestor.validation.streetAddressRequired;
        }

        if (!validateRequired(formData.city)) {
          newErrors.city = messages.auth.registerInvestor.validation.cityRequired;
        }

        if (!validateRequired(formData.state)) {
          newErrors.state = messages.auth.registerInvestor.validation.stateRequired;
        } else if (formData.state.length !== 2) {
          newErrors.state = messages.auth.registerInvestor.validation.stateInvalid;
        }
        break;

      case 'investmentPreferences':
        if (formData.preferredSdgs.length === 0) {
          newErrors.preferredSdgs = messages.auth.registerInvestor.validation.preferredSdgsRequired;
        }

        if (formData.minimumDonationAmount && formData.maximumDonationAmount) {
          const min = parseFloat(formData.minimumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.'));
          const max = parseFloat(formData.maximumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.'));
          if (max < min) {
            newErrors.maximumDonationAmount = messages.auth.registerInvestor.validation.maxLessThanMin;
          }
        }
        break;

      case 'accountDetails':
        if (!validateRequired(formData.responsibleName)) {
          newErrors.responsibleName = messages.auth.registerInvestor.validation.responsibleNameRequired;
        } else if (!validateMinLength(formData.responsibleName, 3)) {
          newErrors.responsibleName = messages.auth.registerInvestor.validation.responsibleNameMinLength;
        }

        if (!validateRequired(formData.email)) {
          newErrors.email = messages.auth.registerInvestor.validation.emailRequired;
        } else if (!validateEmail(formData.email)) {
          newErrors.email = messages.auth.registerInvestor.validation.emailInvalid;
        }

        if (!validateRequired(formData.password)) {
          newErrors.password = messages.auth.registerInvestor.validation.passwordRequired;
        } else {
          const passwordValidation = validatePassword(formData.password);
          if (!passwordValidation.isValid) {
            newErrors.password = messages.auth.registerInvestor.validation.passwordTooWeak;
          }
        }

        if (!validateRequired(formData.confirmPassword)) {
          newErrors.confirmPassword = messages.auth.registerInvestor.validation.confirmPasswordRequired;
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = messages.auth.registerInvestor.validation.passwordMismatch;
        }

        if (formData.responsiblePhone && !validatePhone(formData.responsiblePhone)) {
          newErrors.responsiblePhone = messages.auth.registerInvestor.validation.phoneInvalid;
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
        
        // Institutional details
        legalStructure: formData.legalStructure,
        sector: formData.sector,
        phone: formData.phone,
        companyEmail: formData.companyEmail,
        zipCode: formData.zipCode,
        streetAddress: formData.streetAddress,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        
        // Investment preferences
        donationAreas: formData.donationAreas.length > 0 ? formData.donationAreas : undefined,
        preferredRegions: formData.preferredRegions.length > 0 ? formData.preferredRegions : undefined,
        preferredStates: formData.preferredStates.length > 0 ? formData.preferredStates : undefined,
        preferredSdgs: formData.preferredSdgs.map(sdg => parseInt(sdg, 10)),
        preferredSectors: formData.preferredSectors.length > 0 ? formData.preferredSectors : undefined,
        minimumDonationAmount: formData.minimumDonationAmount ? parseFloat(formData.minimumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.')) : undefined,
        maximumDonationAmount: formData.maximumDonationAmount ? parseFloat(formData.maximumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.')) : undefined,
        annualDonationBudget: formData.annualDonationBudget ? parseFloat(formData.annualDonationBudget.replace(/[^\d.,]/g, '').replace(',', '.')) : undefined,
        donationFrequency: formData.donationFrequency,
        isPublicProfile: formData.isPublicProfile,
        profileVisibility: formData.profileVisibility,
        
        // Account details
        email: formData.email,
        password: formData.password,
        responsibleName: formData.responsibleName,
        position: formData.position || undefined,
        department: formData.department || undefined,
        responsiblePhone: formData.responsiblePhone || undefined,
      };

      await registrationApi.registerInvestorCompany(registrationData);
      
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
          {messages.auth.registerInvestor.steps[currentStep]}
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
        {messages.auth.registerInvestor.steps.companyInfo}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.name} *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder={messages.auth.registerInvestor.companyInfo.namePlaceholder}
            error={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-error-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.cnpj} *
          </label>
          <Input
            value={formData.cnpj}
            onChange={(e) => handleInputChange('cnpj', e.target.value)}
            placeholder={messages.auth.registerInvestor.companyInfo.cnpjPlaceholder}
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
          {messages.auth.registerInvestor.companyInfo.description} *
        </label>
        <Textarea
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder={messages.auth.registerInvestor.companyInfo.descriptionPlaceholder}
          error={!!errors.description}
          rows={4}
          maxLength={1000}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        <p className="mt-1 text-sm text-secondary-500">{formData.description.length}/1000</p>
        {errors.description && (
          <p id="description-error" className="mt-1 text-sm text-error-600">{errors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.foundedAt} *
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
            {messages.auth.registerInvestor.companyInfo.website}
          </label>
          <Input
            type="url"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            placeholder={messages.auth.registerInvestor.companyInfo.websitePlaceholder}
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

  const renderInstitutionalDetailsStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.registerInvestor.steps.institutionalDetails}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.legalStructure} *
          </label>
          <Select
            value={formData.legalStructure}
            onChange={(e) => handleInputChange('legalStructure', e.target.value)}
            options={legalStructureOptions}
            placeholder={messages.auth.registerInvestor.institutionalDetails.legalStructurePlaceholder}
            error={!!errors.legalStructure}
          />
          {errors.legalStructure && (
            <p className="mt-1 text-sm text-error-600">{errors.legalStructure}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.sector} *
          </label>
          <Input
            value={formData.sector}
            onChange={(e) => handleInputChange('sector', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.sectorPlaceholder}
            error={!!errors.sector}
          />
          {errors.sector && (
            <p className="mt-1 text-sm text-error-600">{errors.sector}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.phone} *
          </label>
          <Input
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.phonePlaceholder}
            error={!!errors.phone}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-error-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.companyEmail} *
          </label>
          <Input
            type="email"
            value={formData.companyEmail}
            onChange={(e) => handleInputChange('companyEmail', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.companyEmailPlaceholder}
            error={!!errors.companyEmail}
          />
          {errors.companyEmail && (
            <p className="mt-1 text-sm text-error-600">{errors.companyEmail}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.zipCode} *
          </label>
          <Input
            value={formData.zipCode}
            onChange={(e) => handleInputChange('zipCode', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.zipCodePlaceholder}
            error={!!errors.zipCode}
          />
          {errors.zipCode && (
            <p className="mt-1 text-sm text-error-600">{errors.zipCode}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.streetAddress} *
          </label>
          <Input
            value={formData.streetAddress}
            onChange={(e) => handleInputChange('streetAddress', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.streetAddressPlaceholder}
            error={!!errors.streetAddress}
          />
          {errors.streetAddress && (
            <p className="mt-1 text-sm text-error-600">{errors.streetAddress}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.city} *
          </label>
          <Input
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.cityPlaceholder}
            error={!!errors.city}
          />
          {errors.city && (
            <p className="mt-1 text-sm text-error-600">{errors.city}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.state} *
          </label>
          <Select
            value={formData.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            options={brazilianStates.map(state => ({ value: state, label: state }))}
            placeholder={messages.auth.registerInvestor.institutionalDetails.statePlaceholder}
            error={!!errors.state}
          />
          {errors.state && (
            <p className="mt-1 text-sm text-error-600">{errors.state}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.country}
          </label>
          <Input
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.countryPlaceholder}
            disabled
          />
        </div>
      </div>
    </div>
  );

  const renderInvestmentPreferencesStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.registerInvestor.steps.investmentPreferences}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.donationAreas}
          </label>
          <Input
            value={formData.donationAreas.join(', ')}
            onChange={(e) => handleInputChange('donationAreas', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="Educação, Saúde, Meio Ambiente..."
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateByComma}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.preferredSdgs} *
          </label>
          <Input
            value={formData.preferredSdgs.join(', ')}
            onChange={(e) => handleInputChange('preferredSdgs', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="1, 3, 4, 8..."
            error={!!errors.preferredSdgs}
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.sdgNumbers}</p>
          {errors.preferredSdgs && (
            <p className="mt-1 text-sm text-error-600">{errors.preferredSdgs}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.preferredRegions}
          </label>
          <Input
            value={formData.preferredRegions.join(', ')}
            onChange={(e) => handleInputChange('preferredRegions', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="Norte, Nordeste, Sudeste..."
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateRegions}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.preferredStates}
          </label>
          <Input
            value={formData.preferredStates.join(', ')}
            onChange={(e) => handleInputChange('preferredStates', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="SP, RJ, MG..."
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateStates}</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.registerInvestor.investmentPreferences.preferredSectors}
        </label>
        <Input
          value={formData.preferredSectors.join(', ')}
          onChange={(e) => handleInputChange('preferredSectors', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
          placeholder={messages.auth.registerInvestor.investmentPreferences.preferredSectorsPlaceholder}
        />
                    <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateSectors}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.minimumDonationAmount}
          </label>
          <Input
            value={formData.minimumDonationAmount}
            onChange={(e) => handleInputChange('minimumDonationAmount', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.minimumDonationAmountPlaceholder}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.maximumDonationAmount}
          </label>
          <Input
            value={formData.maximumDonationAmount}
            onChange={(e) => handleInputChange('maximumDonationAmount', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.maximumDonationAmountPlaceholder}
            error={!!errors.maximumDonationAmount}
          />
          {errors.maximumDonationAmount && (
            <p className="mt-1 text-sm text-error-600">{errors.maximumDonationAmount}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.annualDonationBudget}
          </label>
          <Input
            value={formData.annualDonationBudget}
            onChange={(e) => handleInputChange('annualDonationBudget', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.annualDonationBudgetPlaceholder}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.donationFrequency}
          </label>
          <Select
            value={formData.donationFrequency}
            onChange={(e) => handleInputChange('donationFrequency', e.target.value)}
            options={donationFrequencyOptions}
            placeholder={messages.auth.registerInvestor.investmentPreferences.donationFrequencyPlaceholder}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.profileVisibility}
          </label>
          <Select
            value={formData.profileVisibility}
            onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
            options={profileVisibilityOptions}
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isPublicProfile"
          checked={formData.isPublicProfile}
          onChange={(e) => handleInputChange('isPublicProfile', e.target.checked)}
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-primary-300 rounded"
        />
        <label htmlFor="isPublicProfile" className="ml-2 block text-sm text-primary-900">
          {messages.auth.registerInvestor.investmentPreferences.isPublicProfile}
        </label>
      </div>
    </div>
  );

  const renderAccountDetailsStep = () => (
    <div className="space-y-6">
      <h3 className={`${designSystem.heading.h3} text-center mb-6`}>
        {messages.auth.registerInvestor.steps.accountDetails}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.responsibleName} *
          </label>
          <Input
            value={formData.responsibleName}
            onChange={(e) => handleInputChange('responsibleName', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.responsibleNamePlaceholder}
            error={!!errors.responsibleName}
          />
          {errors.responsibleName && (
            <p className="mt-1 text-sm text-error-600">{errors.responsibleName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.email} *
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.emailPlaceholder}
            error={!!errors.email}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-error-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.password} *
          </label>
          <Input
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.passwordPlaceholder}
            error={!!errors.password}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-error-600">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.confirmPassword} *
          </label>
          <Input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.confirmPasswordPlaceholder}
            error={!!errors.confirmPassword}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-error-600">{errors.confirmPassword}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.position}
          </label>
          <Input
            value={formData.position}
            onChange={(e) => handleInputChange('position', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.positionPlaceholder}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.department}
          </label>
          <Input
            value={formData.department}
            onChange={(e) => handleInputChange('department', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.departmentPlaceholder}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.responsiblePhone}
          </label>
          <Input
            value={formData.responsiblePhone}
            onChange={(e) => handleInputChange('responsiblePhone', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.responsiblePhonePlaceholder}
            error={!!errors.responsiblePhone}
          />
          {errors.responsiblePhone && (
            <p className="mt-1 text-sm text-error-600">{errors.responsiblePhone}</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'companyInfo':
        return renderCompanyInfoStep();
      case 'institutionalDetails':
        return renderInstitutionalDetailsStep();
      case 'investmentPreferences':
        return renderInvestmentPreferencesStep();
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
            {messages.auth.registerInvestor.buttons.previous}
          </Button>

          <div className="flex gap-4">
            {isLastStep ? (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="min-w-[200px]"
              >
                {isSubmitting ? messages.auth.registerInvestor.buttons.registering : messages.auth.registerInvestor.buttons.register}
              </Button>
            ) : (
              <Button onClick={handleNext}>
                {messages.auth.registerInvestor.buttons.next}
              </Button>
            )}
          </div>
        </div>
      </Card>
      {isSubmitting && <PageLoader variant="overlay" message="Registrando..." />}
    </>
  );
}; 