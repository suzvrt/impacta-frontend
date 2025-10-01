import React, { useMemo } from 'react';
import { useProjectFormStore } from '../stores/project-form-store';
import { validateStep, stepSchemas } from '../lib/validators/project-schema';
import { tokenManager } from '../services/authApi';

export interface StepValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export interface UseStepValidationResult {
  stepValidations: Record<number, StepValidationResult>;
  allRequiredStepsValid: boolean;
  getStepStatus: (stepNumber: number) => 'valid' | 'invalid' | 'optional';
  getStepErrors: (stepNumber: number) => string[];
}

// Define which steps are required vs optional
const STEP_REQUIREMENTS = {
  0: 'admin_required', // Company Selection - required only for admin users
  1: 'required', // Basic Info - required
  2: 'required', // Objectives - required  
  3: 'required', // SDGs - required
  4: 'required', // Target Audience - required
  5: 'required', // Budget - required
  6: 'optional', // Milestones - optional
  7: 'optional', // Documents - optional
  8: 'optional', // Images - optional
  9: 'optional', // Video - optional
} as const;

export const useStepValidation = (): UseStepValidationResult => {
  const { formData, touchedSteps } = useProjectFormStore();
  
  // Check if user is admin
  const isAdmin = React.useMemo(() => {
    const user = tokenManager.getUserData();
    return user?.role === 'admin' || user?.role === 'super_admin';
  }, []);

  // Validate each step
  const stepValidations = useMemo(() => {
    const validations: Record<number, StepValidationResult> = {};

    for (let step = 0; step <= 9; step++) {
      const schema = stepSchemas[step as keyof typeof stepSchemas];
      
      if (!schema) {
        validations[step] = { isValid: false, errors: { general: 'Schema não encontrado' } };
        continue;
      }

      try {
        // Validate the step data
        const result = validateStep(step, formData);
        
        if (step === 0) {
          console.log('Step0 validation:', { step, formData, result });
        }
        
        if (result.success) {
          validations[step] = { isValid: true, errors: {} };
        } else {
          validations[step] = { isValid: false, errors: result.errors };
        }
      } catch (error) {
        validations[step] = { 
          isValid: false, 
          errors: { general: 'Erro de validação' } 
        };
      }
    }

    return validations;
  }, [formData]);

  // Check if all required steps are valid
  const allRequiredStepsValid = useMemo(() => {
    for (let step = 0; step <= 9; step++) {
      const requirement = STEP_REQUIREMENTS[step as keyof typeof STEP_REQUIREMENTS];
      
      // Skip step 0 if user is not admin
      if (step === 0 && !isAdmin) {
        continue;
      }
      
      if ((requirement === 'required' || (requirement === 'admin_required' && isAdmin)) && !stepValidations[step]?.isValid) {
        return false;
      }
    }
    
    return true;
  }, [stepValidations, isAdmin]);

  // Get step status for stepper display
  const getStepStatus = (stepNumber: number): 'valid' | 'invalid' | 'optional' => {
    const requirement = STEP_REQUIREMENTS[stepNumber as keyof typeof STEP_REQUIREMENTS];
    const validation = stepValidations[stepNumber];
    const isStepTouched = touchedSteps[stepNumber] || false;

    // Debug log for step status
    if (stepNumber <= 2) {
      console.log(`getStepStatus(${stepNumber}):`, {
        requirement,
        validation: validation ? { isValid: validation.isValid, errors: validation.errors } : null,
        isStepTouched,
        isAdmin,
        formData: { company_id: formData.company_id, project_name: formData.project_name?.substring(0, 20) }
      });
    }

    // For step 0, only show validation if user is admin
    if (stepNumber === 0 && !isAdmin) {
      return 'optional';
    }

    if (!validation) return 'invalid';

    // If step hasn't been touched yet, don't show validation errors
    if (!isStepTouched) {
      return 'optional'; // Show as neutral/pending
    }

    if (requirement === 'optional') {
      // For optional steps, consider them valid if they're empty OR properly filled
      const hasData = hasStepData(stepNumber);
      return hasData && !validation.isValid ? 'invalid' : 'valid';
    } else if (requirement === 'admin_required' && isAdmin) {
      // For admin-required steps, they must be valid when user is admin
      return validation.isValid ? 'valid' : 'invalid';
    } else if (requirement === 'required') {
      // For required steps, they must be valid
      return validation.isValid ? 'valid' : 'invalid';
    } else {
      return 'optional';
    }
  };

  // Get human-readable errors for a step
  const getStepErrors = (stepNumber: number): string[] => {
    const validation = stepValidations[stepNumber];
    if (!validation || validation.isValid) return [];

    const errors: string[] = [];
    
    Object.entries(validation.errors).forEach(([field, error]) => {
      if (field === 'general') {
        errors.push(error);
      } else {
        // Convert field names to human-readable labels
        const fieldLabel = getFieldLabel(stepNumber, field);
        errors.push(`${fieldLabel}: ${error}`);
      }
    });

    return errors;
  };

  return {
    stepValidations,
    allRequiredStepsValid,
    getStepStatus,
    getStepErrors,
  };
};

// Helper function to check if a step has any data
const hasStepData = (stepNumber: number): boolean => {
  const { formData } = useProjectFormStore.getState();
  
  switch (stepNumber) {
    case 0: // Company Selection
      return !!formData.company_id;
    
    case 1: // Basic Info
      return !!(
        formData.project_name?.trim() ||
        formData.executive_summary?.trim() ||
        formData.primary_impact_area?.trim() ||
        formData.project_city?.trim() ||
        formData.project_state?.trim()
      );
    
    case 2: // Objectives
      return !!(
        formData.general_objective?.trim() ||
        formData.full_description?.trim() ||
        formData.methodology?.trim() ||
        formData.specific_objectives.some(obj => obj.trim())
      );
    
    case 3: // SDGs
      return formData.sdgs.length > 0;
    
    case 4: // Target Audience
      return !!(
        formData.target_audience_profile?.trim() ||
        formData.start_date?.trim() ||
        formData.end_date?.trim() ||
        formData.timeline_description?.trim() ||
        formData.success_indicators.some(ind => ind.trim()) ||
        formData.estimated_beneficiaries > 0
      );
    
    case 5: // Budget
      return !!(
        formData.total_amount_requested > 0 ||
        formData.preferred_disbursement_method?.trim() ||
        formData.other_funding_description?.trim() ||
        (formData.has_other_funding_sources && (formData.other_funding_amount || 0) > 0)
      );
    
    case 6: // Milestones
      return formData.milestones.length > 0 && formData.milestones.some(m => 
        m.milestone_name?.trim() || m.planned_date?.trim()
      );
    
    case 7: // Documents
      return formData.documents.length > 0 && formData.documents.some(d => 
        d.document_name?.trim() || d.document_type?.trim()
      );
    
    case 8: // Images
      return formData.project_images.length > 0 && formData.project_images.some(img => 
        img.altText?.trim() || img.file || img.url
      );
    
    case 9: // Video
      return !!(
        formData.promotional_video_url?.trim() ||
        formData.promotional_video_platform?.trim() ||
        formData.promotional_video_description?.trim()
      );
    
    default:
      return false;
  }
};

// Helper function to get human-readable field labels
const getFieldLabel = (stepNumber: number, field: string): string => {
  const fieldLabels: Record<string, Record<string, string>> = {
    0: {
      company_id: 'Empresa Responsável'
    },
    1: {
      project_name: 'Nome do Projeto',
      executive_summary: 'Resumo Executivo',
      primary_impact_area: 'Área de Impacto',
      project_city: 'Cidade',
      project_state: 'Estado',
      project_country: 'País'
    },
    2: {
      general_objective: 'Objetivo Geral',
      specific_objectives: 'Objetivos Específicos',
      full_description: 'Descrição Completa',
      methodology: 'Metodologia'
    },
    3: {
      sdgs: 'ODS (Objetivos de Desenvolvimento Sustentável)'
    },
    4: {
      target_audience_profile: 'Perfil do Público-Alvo',
      estimated_beneficiaries: 'Beneficiários Estimados',
      start_date: 'Data de Início',
      end_date: 'Data de Fim',
      timeline_description: 'Descrição do Cronograma',
      success_indicators: 'Indicadores de Sucesso'
    },
    5: {
      total_amount_requested: 'Valor Solicitado',
      preferred_disbursement_method: 'Método de Desembolso',
      other_funding_description: 'Descrição de Outros Recursos',
      other_funding_amount: 'Valor de Outros Recursos'
    },
    6: {
      milestones: 'Marcos do Projeto',
      milestone_name: 'Nome do Marco',
      planned_date: 'Data Planejada'
    },
    7: {
      documents: 'Documentos',
      document_name: 'Nome do Documento',
      document_type: 'Tipo do Documento'
    },
    8: {
      project_images: 'Imagens',
      altText: 'Texto Alternativo'
    },
    9: {
      promotional_video_url: 'URL do Vídeo',
      promotional_video_platform: 'Plataforma do Vídeo',
      promotional_video_description: 'Descrição do Vídeo'
    }
  };

  return fieldLabels[stepNumber]?.[field] || field;
};
