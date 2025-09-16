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
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const initialTouchedSteps: Record<Step, boolean> = useMemo(() => ({
    companyInfo: false,
    institutionalDetails: false,
    investmentPreferences: false,
    accountDetails: false,
  }), []);
  const [touchedSteps, setTouchedSteps] = useState<Record<Step, boolean>>(initialTouchedSteps);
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
    // Mark field as touched
    if (!touched[String(field)]) {
      setTouched(prev => ({ ...prev, [String(field)]: true }));
    }
  };

  const setStepTouched = useCallback((step: Step) => {
    setTouchedSteps(prev => ({ ...prev, [step]: true }));
  }, []);

  // Field-level error message (Português), only logic; display is handled by Validated* components
  const getFieldError = useCallback((field: keyof FormData): string => {
    switch (field) {
      case 'name':
        if (!validateRequired(formData.name)) return messages.auth.registerInvestor.validation.nameRequired;
        if (!validateMinLength(formData.name, 3)) return messages.auth.registerInvestor.validation.nameMinLength;
        return '';
      case 'cnpj':
        if (!validateRequired(formData.cnpj)) return messages.auth.registerInvestor.validation.cnpjRequired;
        if (!validateCNPJ(formData.cnpj)) return messages.auth.registerInvestor.validation.cnpjInvalid;
        return '';
      case 'description':
        if (!validateRequired(formData.description)) return messages.auth.registerInvestor.validation.descriptionRequired;
        if (!validateMinLength(formData.description, 50)) return messages.auth.registerInvestor.validation.descriptionMinLength;
        return '';
      case 'foundedAt':
        if (!validateRequired(formData.foundedAt)) return messages.auth.registerInvestor.validation.foundedAtRequired;
        return '';
      case 'website':
        if (formData.website && !validateWebsite(formData.website)) return messages.auth.registerInvestor.validation.websiteInvalid;
        return '';
      case 'legalStructure':
        if (!validateRequired(formData.legalStructure)) return messages.auth.registerInvestor.validation.legalStructureRequired;
        return '';
      case 'sector':
        if (!validateRequired(formData.sector)) return messages.auth.registerInvestor.validation.sectorRequired;
        return '';
      case 'phone':
        if (!validateRequired(formData.phone)) return messages.auth.registerInvestor.validation.phoneRequired;
        if (!validatePhone(formData.phone)) return messages.auth.registerInvestor.validation.phoneInvalid;
        return '';
      case 'companyEmail':
        if (!validateRequired(formData.companyEmail)) return messages.auth.registerInvestor.validation.companyEmailRequired;
        if (!validateEmail(formData.companyEmail)) return messages.auth.registerInvestor.validation.companyEmailInvalid;
        return '';
      case 'zipCode':
        if (!validateRequired(formData.zipCode)) return messages.auth.registerInvestor.validation.zipCodeRequired;
        if (!validateZipCode(formData.zipCode)) return messages.auth.registerInvestor.validation.zipCodeInvalid;
        return '';
      case 'streetAddress':
        if (!validateRequired(formData.streetAddress)) return messages.auth.registerInvestor.validation.streetAddressRequired;
        return '';
      case 'city':
        if (!validateRequired(formData.city)) return messages.auth.registerInvestor.validation.cityRequired;
        return '';
      case 'state':
        if (!validateRequired(formData.state)) return messages.auth.registerInvestor.validation.stateRequired;
        if (formData.state.length !== 2) return messages.auth.registerInvestor.validation.stateInvalid;
        return '';
      case 'preferredSdgs':
        if (formData.preferredSdgs.length === 0) return messages.auth.registerInvestor.validation.preferredSdgsRequired;
        return '';
      case 'maximumDonationAmount': {
        if (formData.minimumDonationAmount && formData.maximumDonationAmount) {
          const min = parseFloat(formData.minimumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.'));
          const max = parseFloat(formData.maximumDonationAmount.replace(/[^\d.,]/g, '').replace(',', '.'));
          if (!isNaN(min) && !isNaN(max) && max < min) return messages.auth.registerInvestor.validation.maxLessThanMin;
        }
        return '';
      }
      case 'responsibleName':
        if (!validateRequired(formData.responsibleName)) return messages.auth.registerInvestor.validation.responsibleNameRequired;
        if (!validateMinLength(formData.responsibleName, 3)) return messages.auth.registerInvestor.validation.responsibleNameMinLength;
        return '';
      case 'email':
        if (!validateRequired(formData.email)) return messages.auth.registerInvestor.validation.emailRequired;
        if (!validateEmail(formData.email)) return messages.auth.registerInvestor.validation.emailInvalid;
        return '';
      case 'password': {
        if (!validateRequired(formData.password)) return messages.auth.registerInvestor.validation.passwordRequired;
        const pw = validatePassword(formData.password);
        if (!pw.isValid) return messages.auth.registerInvestor.validation.passwordTooWeak;
        return '';
      }
      case 'confirmPassword':
        if (!validateRequired(formData.confirmPassword)) return messages.auth.registerInvestor.validation.confirmPasswordRequired;
        if (formData.password !== formData.confirmPassword) return messages.auth.registerInvestor.validation.passwordMismatch;
        return '';
      case 'responsiblePhone':
        if (formData.responsiblePhone && !validatePhone(formData.responsiblePhone)) return messages.auth.registerInvestor.validation.phoneInvalid;
        return '';
      default:
        return '';
    }
  }, [formData]);

  const validateCurrentStepFields = useCallback((step: Step): FormErrors => {
    const newErrors: FormErrors = {};
    const add = (f: keyof FormData) => { const e = getFieldError(f); if (e) newErrors[String(f)] = e; };
    switch (step) {
      case 'companyInfo':
        ['name','cnpj','description','foundedAt','website'].forEach(f => add(f as keyof FormData));
        break;
      case 'institutionalDetails':
        ['legalStructure','sector','phone','companyEmail','zipCode','streetAddress','city','state'].forEach(f => add(f as keyof FormData));
        break;
      case 'investmentPreferences':
        ['preferredSdgs','maximumDonationAmount'].forEach(f => add(f as keyof FormData));
        break;
      case 'accountDetails':
        ['responsibleName','email','password','confirmPassword','responsiblePhone'].forEach(f => add(f as keyof FormData));
        break;
    }
    return newErrors;
  }, [getFieldError]);

  const handleFieldBlur = (field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [String(field)]: true }));
    const err = getFieldError(field);
    setErrors(prev => ({ ...prev, [String(field)]: err }));
  };

  const validateStep = (step: Step): boolean => {
    const newErrors = validateCurrentStepFields(step);
    setErrors(prev => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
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

  const stepStatus = useMemo(() => {
    const status: Record<Step, 'neutral' | 'valid' | 'invalid' | 'current'> = {
      companyInfo: 'neutral',
      institutionalDetails: 'neutral',
      investmentPreferences: 'neutral',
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
          {messages.auth.registerInvestor.steps[currentStep]}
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
            <div key={step} className="flex items-center" title={messages.auth.registerInvestor.steps[step]}>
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
          <ValidatedInput
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
            placeholder={messages.auth.registerInvestor.companyInfo.namePlaceholder}
            label={messages.auth.registerInvestor.companyInfo.name + ' *'}
            error={touched['name'] ? (errors.name || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.cnpj} *
          </label>
          <ValidatedInput
            value={formData.cnpj}
            onChange={(e) => handleInputChange('cnpj', e.target.value)}
            onBlur={() => handleFieldBlur('cnpj')}
            placeholder={messages.auth.registerInvestor.companyInfo.cnpjPlaceholder}
            label={messages.auth.registerInvestor.companyInfo.cnpj + ' *'}
            error={touched['cnpj'] ? (errors.cnpj || '') : ''}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.registerInvestor.companyInfo.description} *
        </label>
        <ValidatedInput
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          onBlur={() => handleFieldBlur('description')}
          placeholder={messages.auth.registerInvestor.companyInfo.descriptionPlaceholder}
          label={messages.auth.registerInvestor.companyInfo.description + ' *'}
          error={touched['description'] ? (errors.description || '') : ''}
          rows={4}
          maxLength={1000}
          minLength={50}
          type="textarea"
          showCharCount
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.foundedAt} *
          </label>
          <ValidatedInput
            type="date"
            value={formData.foundedAt}
            onChange={(e) => handleInputChange('foundedAt', e.target.value)}
            onBlur={() => handleFieldBlur('foundedAt')}
            label={messages.auth.registerInvestor.companyInfo.foundedAt + ' *'}
            error={touched['foundedAt'] ? (errors.foundedAt || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.companyInfo.website}
          </label>
          <ValidatedInput
            type="url"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
            onBlur={() => handleFieldBlur('website')}
            placeholder={messages.auth.registerInvestor.companyInfo.websitePlaceholder}
            label={messages.auth.registerInvestor.companyInfo.website}
            error={touched['website'] ? (errors.website || '') : ''}
          />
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
          <ValidatedSelect
            value={formData.legalStructure}
            onChange={(e) => handleInputChange('legalStructure', e.target.value)}
            onBlur={() => handleFieldBlur('legalStructure')}
            options={legalStructureOptions}
            placeholder={messages.auth.registerInvestor.institutionalDetails.legalStructurePlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.legalStructure + ' *'}
            error={touched['legalStructure'] ? (errors.legalStructure || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.sector} *
          </label>
          <ValidatedInput
            value={formData.sector}
            onChange={(e) => handleInputChange('sector', e.target.value)}
            onBlur={() => handleFieldBlur('sector')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.sectorPlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.sector + ' *'}
            error={touched['sector'] ? (errors.sector || '') : ''}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.phone} *
          </label>
          <ValidatedInput
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            onBlur={() => handleFieldBlur('phone')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.phonePlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.phone + ' *'}
            error={touched['phone'] ? (errors.phone || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.companyEmail} *
          </label>
          <ValidatedInput
            type="email"
            value={formData.companyEmail}
            onChange={(e) => handleInputChange('companyEmail', e.target.value)}
            onBlur={() => handleFieldBlur('companyEmail')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.companyEmailPlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.companyEmail + ' *'}
            error={touched['companyEmail'] ? (errors.companyEmail || '') : ''}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.zipCode} *
          </label>
          <ValidatedInput
            value={formData.zipCode}
            onChange={(e) => handleInputChange('zipCode', e.target.value)}
            onBlur={() => handleFieldBlur('zipCode')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.zipCodePlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.zipCode + ' *'}
            error={touched['zipCode'] ? (errors.zipCode || '') : ''}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.streetAddress} *
          </label>
          <ValidatedInput
            value={formData.streetAddress}
            onChange={(e) => handleInputChange('streetAddress', e.target.value)}
            onBlur={() => handleFieldBlur('streetAddress')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.streetAddressPlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.streetAddress + ' *'}
            error={touched['streetAddress'] ? (errors.streetAddress || '') : ''}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.city} *
          </label>
          <ValidatedInput
            value={formData.city}
            onChange={(e) => handleInputChange('city', e.target.value)}
            onBlur={() => handleFieldBlur('city')}
            placeholder={messages.auth.registerInvestor.institutionalDetails.cityPlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.city + ' *'}
            error={touched['city'] ? (errors.city || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.state} *
          </label>
          <ValidatedSelect
            value={formData.state}
            onChange={(e) => handleInputChange('state', e.target.value)}
            onBlur={() => handleFieldBlur('state')}
            options={brazilianStates.map(state => ({ value: state, label: state }))}
            placeholder={messages.auth.registerInvestor.institutionalDetails.statePlaceholder}
            label={messages.auth.registerInvestor.institutionalDetails.state + ' *'}
            error={touched['state'] ? (errors.state || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.institutionalDetails.country}
          </label>
          <ValidatedInput
            value={formData.country}
            onChange={(e) => handleInputChange('country', e.target.value)}
            placeholder={messages.auth.registerInvestor.institutionalDetails.countryPlaceholder}
            disabled
            label={messages.auth.registerInvestor.institutionalDetails.country}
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
          <ValidatedInput
            value={formData.donationAreas.join(', ')}
            onChange={(e) => handleInputChange('donationAreas', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="Educação, Saúde, Meio Ambiente..."
            label={messages.auth.registerInvestor.investmentPreferences.donationAreas}
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateByComma}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.preferredSdgs} *
          </label>
          <ValidatedInput
            value={formData.preferredSdgs.join(', ')}
            onChange={(e) => handleInputChange('preferredSdgs', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="1, 3, 4, 8..."
            label={messages.auth.registerInvestor.investmentPreferences.preferredSdgs + ' *'}
            error={touched['preferredSdgs'] ? (errors.preferredSdgs || '') : ''}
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
          <ValidatedInput
            value={formData.preferredRegions.join(', ')}
            onChange={(e) => handleInputChange('preferredRegions', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="Norte, Nordeste, Sudeste..."
            label={messages.auth.registerInvestor.investmentPreferences.preferredRegions}
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateRegions}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.preferredStates}
          </label>
          <ValidatedInput
            value={formData.preferredStates.join(', ')}
            onChange={(e) => handleInputChange('preferredStates', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
            placeholder="SP, RJ, MG..."
            label={messages.auth.registerInvestor.investmentPreferences.preferredStates}
          />
                      <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateStates}</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">
          {messages.auth.registerInvestor.investmentPreferences.preferredSectors}
        </label>
        <ValidatedInput
          value={formData.preferredSectors.join(', ')}
          onChange={(e) => handleInputChange('preferredSectors', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
          placeholder={messages.auth.registerInvestor.investmentPreferences.preferredSectorsPlaceholder}
          label={messages.auth.registerInvestor.investmentPreferences.preferredSectors}
        />
                    <p className="mt-1 text-sm text-secondary-500">{messages.forms.hints.separateSectors}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.minimumDonationAmount}
          </label>
          <ValidatedInput
            value={formData.minimumDonationAmount}
            onChange={(e) => handleInputChange('minimumDonationAmount', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.minimumDonationAmountPlaceholder}
            label={messages.auth.registerInvestor.investmentPreferences.minimumDonationAmount}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.maximumDonationAmount}
          </label>
          <ValidatedInput
            value={formData.maximumDonationAmount}
            onChange={(e) => handleInputChange('maximumDonationAmount', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.maximumDonationAmountPlaceholder}
            label={messages.auth.registerInvestor.investmentPreferences.maximumDonationAmount}
            error={touched['maximumDonationAmount'] ? (errors.maximumDonationAmount || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.annualDonationBudget}
          </label>
          <ValidatedInput
            value={formData.annualDonationBudget}
            onChange={(e) => handleInputChange('annualDonationBudget', e.target.value)}
            placeholder={messages.auth.registerInvestor.investmentPreferences.annualDonationBudgetPlaceholder}
            label={messages.auth.registerInvestor.investmentPreferences.annualDonationBudget}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.donationFrequency}
          </label>
          <ValidatedSelect
            value={formData.donationFrequency}
            onChange={(e) => handleInputChange('donationFrequency', e.target.value)}
            onBlur={() => handleFieldBlur('donationFrequency' as keyof FormData)}
            options={donationFrequencyOptions}
            placeholder={messages.auth.registerInvestor.investmentPreferences.donationFrequencyPlaceholder}
            label={messages.auth.registerInvestor.investmentPreferences.donationFrequency}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.investmentPreferences.profileVisibility}
          </label>
          <ValidatedSelect
            value={formData.profileVisibility}
            onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
            options={profileVisibilityOptions}
            label={messages.auth.registerInvestor.investmentPreferences.profileVisibility}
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
          <ValidatedInput
            value={formData.responsibleName}
            onChange={(e) => handleInputChange('responsibleName', e.target.value)}
            onBlur={() => handleFieldBlur('responsibleName')}
            placeholder={messages.auth.registerInvestor.accountDetails.responsibleNamePlaceholder}
            label={messages.auth.registerInvestor.accountDetails.responsibleName + ' *'}
            error={touched['responsibleName'] ? (errors.responsibleName || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.email} *
          </label>
          <ValidatedInput
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
            placeholder={messages.auth.registerInvestor.accountDetails.emailPlaceholder}
            label={messages.auth.registerInvestor.accountDetails.email + ' *'}
            error={touched['email'] ? (errors.email || '') : ''}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.password} *
          </label>
          <ValidatedInput
            type="password"
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            onBlur={() => handleFieldBlur('password')}
            placeholder={messages.auth.registerInvestor.accountDetails.passwordPlaceholder}
            label={messages.auth.registerInvestor.accountDetails.password + ' *'}
            error={touched['password'] ? (errors.password || '') : ''}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.confirmPassword} *
          </label>
          <ValidatedInput
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            onBlur={() => handleFieldBlur('confirmPassword')}
            placeholder={messages.auth.registerInvestor.accountDetails.confirmPasswordPlaceholder}
            label={messages.auth.registerInvestor.accountDetails.confirmPassword + ' *'}
            error={touched['confirmPassword'] ? (errors.confirmPassword || '') : ''}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.position}
          </label>
          <ValidatedInput
            value={formData.position}
            onChange={(e) => handleInputChange('position', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.positionPlaceholder}
            label={messages.auth.registerInvestor.accountDetails.position}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.department}
          </label>
          <ValidatedInput
            value={formData.department}
            onChange={(e) => handleInputChange('department', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.departmentPlaceholder}
            label={messages.auth.registerInvestor.accountDetails.department}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-900 mb-2">
            {messages.auth.registerInvestor.accountDetails.responsiblePhone}
          </label>
          <ValidatedInput
            value={formData.responsiblePhone}
            onChange={(e) => handleInputChange('responsiblePhone', e.target.value)}
            placeholder={messages.auth.registerInvestor.accountDetails.responsiblePhonePlaceholder}
            label={messages.auth.registerInvestor.accountDetails.responsiblePhone}
            onBlur={() => handleFieldBlur('responsiblePhone')}
            error={touched['responsiblePhone'] ? (errors.responsiblePhone || '') : ''}
          />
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