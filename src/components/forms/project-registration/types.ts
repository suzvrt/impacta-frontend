// Shared types and constants for ProjectRegistration components

export interface ProjectFormData {
  // Basic Information
  project_name: string;
  executive_summary: string;
  general_objective: string;
  specific_objectives: string[];
  primary_impact_area: string;
  
  // SDG Selection - NEW
  sdgs: string[]; // Array of SDG numbers as strings (e.g., ['1', '4', '10'])
  
  // Location
  project_city: string;
  project_state: string;
  project_country: string;
  
  // Details
  full_description: string;
  target_audience_profile: string;
  estimated_beneficiaries: number | '';
  methodology: string;
  
  // Timeline
  start_date: string;
  end_date: string;
  duration_months: number | '';
  timeline_description: string;
  success_indicators: string[];
  
  // Budget
  total_amount_requested: number | '';
  has_other_funding_sources: boolean;
  other_funding_description: string;
  other_funding_amount: number | '';
  preferred_disbursement_method: string;
  disbursement_notes: string;
  
  // Milestone Planning
  milestones: MilestoneFormData[];
  
  // Document Upload
  documents: DocumentFormData[];
  
  // Project Images
  project_images: ImageFormData[];
  
  // Promotional Video
  promotional_video_url: string;
  promotional_video_platform: string;
  promotional_video_embed_id: string;
  promotional_video_description: string;
}

export interface MilestoneFormData {
  milestone_name: string;
  milestone_description: string;
  planned_date: string;
  deliverables: string[];
  notes: string;
}

export interface DocumentFormData {
  document_name: string;
  document_type: string;
  description: string;
  is_public: boolean;
  version: string;
  file?: File;
  // Additional properties for handling existing documents
  hasFile?: boolean;
  documentId?: number;
}

export interface ImageFormData {
  file?: File; // Make file optional to handle existing images
  id: string;
  altText: string;
  isPrimary: boolean;
  // Additional properties for handling existing images
  url?: string;
  hasFile?: boolean;
  imageId?: number;
}

// Shared props interface for step components
export interface StepComponentProps {
  formData: ProjectFormData;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onInputChange: (field: keyof ProjectFormData, value: string | number | boolean) => void;
  onMarkFieldAsTouched: (field: string) => void;
  getFieldProps: (field: string) => {
    onBlur: () => void;
    error: boolean;
  };
}

// Specific props for components that handle arrays
export interface ObjectivesStepProps extends StepComponentProps {
  onObjectiveChange: (index: number, value: string) => void;
  onAddObjective: () => void;
  onRemoveObjective: (index: number) => void;
}

export interface TargetAudienceStepProps extends StepComponentProps {
  onIndicatorChange: (index: number, value: string) => void;
  onAddIndicator: () => void;
  onRemoveIndicator: (index: number) => void;
  onDateChange: (field: 'start_date' | 'end_date', value: string) => void;
}

export interface MilestoneStepProps extends StepComponentProps {
  onMilestoneChange: (index: number, field: keyof MilestoneFormData, value: string | string[]) => void;
  onAddMilestone: () => void;
  onRemoveMilestone: (index: number) => void;
  onMilestoneDeliverableChange: (milestoneIndex: number, deliverableIndex: number, value: string) => void;
  onAddMilestoneDeliverable: (milestoneIndex: number) => void;
  onRemoveMilestoneDeliverable: (milestoneIndex: number, deliverableIndex: number) => void;
}

export interface DocumentStepProps extends StepComponentProps {
  onDocumentChange: (index: number, field: keyof DocumentFormData, value: string | boolean | File) => void;
  onAddDocument: (initialData?: Partial<DocumentFormData>) => void;
  onRemoveDocument: (index: number) => void;
}

// Constants
export const IMPACT_AREAS = [
  { value: 'education', label: 'Educação' },
  { value: 'health', label: 'Saúde' },
  { value: 'environment', label: 'Meio Ambiente' },
  { value: 'social_inclusion', label: 'Inclusão Social' },
  { value: 'entrepreneurship', label: 'Empreendedorismo' },
  { value: 'culture', label: 'Cultura' },
  { value: 'sports', label: 'Esportes' },
  { value: 'technology', label: 'Tecnologia' },
  { value: 'human_rights', label: 'Direitos Humanos' },
  { value: 'gender_equality', label: 'Igualdade de Gênero' },
  { value: 'poverty_reduction', label: 'Redução da Pobreza' },
  { value: 'rural_development', label: 'Desenvolvimento Rural' },
  { value: 'urban_development', label: 'Desenvolvimento Urbano' },
  { value: 'disaster_relief', label: 'Assistência a Desastres' },
  { value: 'food_security', label: 'Segurança Alimentar' },
  { value: 'water_sanitation', label: 'Água e Saneamento' },
  { value: 'renewable_energy', label: 'Energia Renovável' },
  { value: 'economic_development', label: 'Desenvolvimento Econômico' },
  { value: 'infrastructure', label: 'Infraestrutura' },
  { value: 'capacity_building', label: 'Fortalecimento de Capacidades' }
];

export const DISBURSEMENT_METHODS = [
  { value: 'lump_sum', label: 'Valor Integral' },
  { value: 'by_phases', label: 'Por Fases' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'quarterly', label: 'Trimestral' },
  { value: 'milestone_based', label: 'Por Marcos/Resultados' },
  { value: 'reimbursement', label: 'Reembolso' },
  { value: 'other', label: 'Outro' }
];

export const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export const DOCUMENT_TYPES = [
  { value: 'project_proposal', label: 'Proposta do Projeto' },
  { value: 'budget_spreadsheet', label: 'Planilha Orçamentária' },
  { value: 'timeline_chart', label: 'Cronograma de Execução' },
  { value: 'partnership_agreement', label: 'Acordo de Parceria' },
  { value: 'technical_specification', label: 'Especificação Técnica' },
  { value: 'legal_document', label: 'Documento Legal' },
  { value: 'impact_assessment', label: 'Avaliação de Impacto' },
  { value: 'risk_analysis', label: 'Análise de Riscos' },
  { value: 'sustainability_plan', label: 'Plano de Sustentabilidade' },
  { value: 'monitoring_plan', label: 'Plano de Monitoramento' },
  { value: 'other', label: 'Outro' },
];

export const VIDEO_PLATFORMS = [
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' }
]; 