import { z } from 'zod';

// Step 0: Company Selection Schema (for admin users)
export const companySelectionSchema = z.object({
  company_id: z.number()
    .min(1, 'ID da empresa deve ser um número positivo')
    .refine((val) => val > 0, 'ID da empresa é obrigatório')
});

// Step 1: Basic Info Schema
export const basicInfoSchema = z.object({
  project_name: z.string()
    .min(3, 'O nome do projeto deve ter pelo menos 3 caracteres')
    .max(255, 'O nome do projeto deve ter no máximo 255 caracteres')
    .refine((val) => val.trim().length > 0, 'O nome do projeto é obrigatório'),
  
  executive_summary: z.string()
    .min(50, 'O resumo executivo deve ter pelo menos 50 caracteres')
    .max(500, 'O resumo executivo deve ter no máximo 500 caracteres')
    .refine((val) => val.trim().length > 0, 'O resumo executivo é obrigatório'),
  
  primary_impact_area: z.string()
    .min(1, 'A área de impacto principal é obrigatória'),
  
  project_city: z.string()
    .min(1, 'A cidade do projeto é obrigatória')
    .max(100, 'A cidade deve ter no máximo 100 caracteres')
    .refine((val) => val.trim().length > 0, 'A cidade do projeto é obrigatória'),
  
  project_state: z.string()
    .min(1, 'O estado do projeto é obrigatório')
    .max(50, 'O estado deve ter no máximo 50 caracteres'),
  
  project_country: z.string()
    .default('Brasil')
    .optional()
});

// Step 2: Objectives Schema
export const objectivesSchema = z.object({
  general_objective: z.string()
    .min(20, 'O objetivo geral deve ter pelo menos 20 caracteres')
    .refine((val) => val.trim().length > 0, 'O objetivo geral é obrigatório'),
  
  specific_objectives: z.array(z.string())
    .min(1, 'Pelo menos um objetivo específico é obrigatório')
    .refine((objectives) => objectives.filter(obj => obj.trim().length > 0).length > 0, 
      'Pelo menos um objetivo específico válido é obrigatório'),
  
  full_description: z.string()
    .min(100, 'A descrição completa deve ter pelo menos 100 caracteres')
    .refine((val) => val.trim().length > 0, 'A descrição completa é obrigatória'),
  
  methodology: z.string()
    .min(50, 'A metodologia deve ter pelo menos 50 caracteres')
    .refine((val) => val.trim().length > 0, 'A metodologia é obrigatória')
});

// Step 3: SDGs Schema
export const sdgSchema = z.object({
  sdgs: z.array(z.string())
    .min(1, 'Selecione pelo menos 1 ODS relevante para seu projeto')
    .max(5, 'Selecione no máximo 5 ODS para manter o foco do projeto')
});

// Step 4: Target Audience Schema
export const targetAudienceSchema = z.object({
  target_audience_profile: z.string()
    .min(1, 'O perfil do público-alvo é obrigatório')
    .min(30, 'O perfil do público-alvo deve ter pelo menos 30 caracteres')
    .max(1000, 'O perfil do público-alvo deve ter no máximo 1000 caracteres')
    .refine((val) => val.trim().length > 0, 'O perfil do público-alvo é obrigatório'),
  
  estimated_beneficiaries: z.number()
    .min(1, 'O número de beneficiários deve ser pelo menos 1')
    .max(10000000, 'O número de beneficiários não pode ser superior a 10 milhões')
    .refine((val) => Number.isInteger(val), 'O número de beneficiários deve ser um número inteiro'),
  
  start_date: z.string()
    .min(1, 'A data de início é obrigatória')
    .refine((val) => {
      if (!val.trim()) return false;
      const date = new Date(val);
      return !isNaN(date.getTime()) && date >= new Date();
    }, 'A data de início deve ser uma data válida no futuro ou hoje'),
  
  end_date: z.string()
    .min(1, 'A data de término é obrigatória')
    .refine((val) => {
      if (!val.trim()) return false;
      const date = new Date(val);
      return !isNaN(date.getTime()) && date >= new Date();
    }, 'A data de término deve ser uma data válida no futuro ou hoje'),
  
  duration_months: z.number()
    .min(1, 'A duração deve ser pelo menos 1 mês')
    .max(120, 'A duração não pode ser superior a 10 anos')
    .optional(),
  
  timeline_description: z.string()
    .max(500, 'A descrição do cronograma deve ter no máximo 500 caracteres')
    .optional(),
  
  success_indicators: z.array(z.string())
    .min(1, 'Pelo menos um indicador de sucesso é obrigatório')
    .max(10, 'Máximo de 10 indicadores de sucesso permitidos')
    .refine((indicators) => indicators.filter(ind => ind.trim().length > 0).length > 0, 
      'Pelo menos um indicador de sucesso válido é obrigatório')
    .refine((indicators) => indicators.every(ind => ind.trim().length >= 10), 
      'Cada indicador deve ter pelo menos 10 caracteres')
}).refine((data) => {
  if (!data.start_date || !data.end_date) return true;
  
  const startDate = new Date(data.start_date);
  const endDate = new Date(data.end_date);
  
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return true;
  
  return endDate > startDate;
}, {
  message: 'A data de término deve ser posterior à data de início',
  path: ['end_date']
}).refine((data) => {
  if (!data.start_date || !data.end_date) return true;
  
  const startDate = new Date(data.start_date);
  const endDate = new Date(data.end_date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return true;
  
  return startDate >= today;
}, {
  message: 'A data de início não pode ser anterior a hoje',
  path: ['start_date']
});

// Step 5: Budget Schema
export const budgetSchema = z.object({
  total_amount_requested: z.number()
    .positive('O valor solicitado deve ser um número positivo válido')
    .max(10000000, 'O valor solicitado não pode ser superior a R$ 10.000.000'),
  
  has_other_funding_sources: z.boolean(),
  
  other_funding_description: z.string().optional(),
  
  other_funding_amount: z.number().min(0, 'O valor de outras fontes deve ser um número válido (0 ou positivo)').optional(),
  
  preferred_disbursement_method: z.string()
    .min(1, 'O método de desembolso preferido é obrigatório'),
  
  disbursement_notes: z.string().optional()
}).refine((data) => {
  if (data.has_other_funding_sources) {
    return data.other_funding_description && data.other_funding_description.trim().length > 0;
  }
  return true;
}, {
  message: 'A descrição de outras fontes de financiamento é obrigatória quando há outras fontes',
  path: ['other_funding_description']
});

// Step 6: Milestones Schema
export const milestonesSchema = z.object({
  milestones: z.array(z.object({
    milestone_name: z.string()
      .min(1, 'Nome do marco é obrigatório')
      .refine((val) => val.trim().length > 0, 'Nome do marco é obrigatório'),
    
    milestone_description: z.string().optional(),
    
    planned_date: z.string().optional(),
    
    deliverables: z.array(z.string()),
    
    notes: z.string().optional()
  }))
});

// Step 7: Documents Schema
export const documentsSchema = z.object({
  documents: z.array(z.object({
    document_name: z.string()
      .min(1, 'Nome do documento é obrigatório')
      .refine((val) => val.trim().length > 0, 'Nome do documento é obrigatório'),
    
    document_type: z.string()
      .min(1, 'Tipo do documento é obrigatório'),
    
    description: z.string().optional(),
    
    is_public: z.boolean(),
    
    version: z.string(),
    
    file: z.instanceof(File).optional(),
    
    hasFile: z.boolean().optional(),
    
    documentId: z.number().optional()
  }))
});

// Step 8: Images Schema
export const imagesSchema = z.object({
  project_images: z.array(z.object({
    id: z.string().optional(),
    
    file: z.instanceof(File).optional(),
    
    url: z.string().optional(),
    
    altText: z.string(),
    
    isPrimary: z.boolean(),
    
    hasFile: z.boolean().optional(),
    
    imageId: z.number().optional()
  }))
});

// Step 9: Video Schema
export const videoSchema = z.object({
  promotional_video_url: z.string().optional(),
  
  promotional_video_platform: z.string().optional(),
  
  promotional_video_embed_id: z.string().optional(),
  
  promotional_video_description: z.string().optional()
});

// Combined schema for complete form validation
export const completeProjectSchema = basicInfoSchema
  .merge(objectivesSchema)
  .merge(sdgSchema)
  .merge(targetAudienceSchema)
  .merge(budgetSchema)
  .merge(milestonesSchema)
  .merge(documentsSchema)
  .merge(imagesSchema)
  .merge(videoSchema);

// Export types for TypeScript inference
export type CompanySelectionData = z.infer<typeof companySelectionSchema>;
export type BasicInfoData = z.infer<typeof basicInfoSchema>;
export type ObjectivesData = z.infer<typeof objectivesSchema>;
export type SDGData = z.infer<typeof sdgSchema>;
export type TargetAudienceData = z.infer<typeof targetAudienceSchema>;
export type BudgetData = z.infer<typeof budgetSchema>;
export type MilestonesData = z.infer<typeof milestonesSchema>;
export type DocumentsData = z.infer<typeof documentsSchema>;
export type ImagesData = z.infer<typeof imagesSchema>;
export type VideoData = z.infer<typeof videoSchema>;
export type CompleteProjectData = z.infer<typeof completeProjectSchema>;

// Step validation mapping
export const stepSchemas = {
  0: companySelectionSchema,
  1: basicInfoSchema,
  2: objectivesSchema,
  3: sdgSchema,
  4: targetAudienceSchema,
  5: budgetSchema,
  6: milestonesSchema,
  7: documentsSchema,
  8: imagesSchema,
  9: videoSchema
} as const;

// Helper function to validate a specific step
export const validateStep = (step: number, data: any): { success: boolean; errors: Record<string, string> } => {
  const schema = stepSchemas[step as keyof typeof stepSchemas];
  if (!schema) {
    console.log('validateStep: No schema found for step:', step);
    return { success: false, errors: { general: 'Invalid step number' } };
  }
  
  if (step === 0) {
    console.log('validateStep: Step 0 validation:', { step, data, schema });
  }
  
  try {
    schema.parse(data);
    if (step === 0) {
      console.log('validateStep: Step 0 validation successful');
    }
    return { success: true, errors: {} };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((err: any) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      if (step === 0) {
        console.log('validateStep: Step 0 validation failed:', errors);
      }
      return { success: false, errors };
    }
    if (step === 0) {
      console.log('validateStep: Step 0 validation error:', error);
    }
    return { success: false, errors: { general: 'Validation error' } };
  }
};

// Helper function to validate all steps
export const validateAllSteps = (data: any): { success: boolean; errors: Record<string, string> } => {
  try {
    completeProjectSchema.parse(data);
    return { success: true, errors: {} };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.issues.forEach((err: any) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return { success: false, errors };
    }
    return { success: false, errors: { general: 'Validation error' } };
  }
}; 