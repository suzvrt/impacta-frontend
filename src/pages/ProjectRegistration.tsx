import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { designSystem } from '../styles/components';
import { projectApi } from '../services/projectApi';
import { useDrafts, useAutoSaveDraft, useSubmittedProjectEdit } from '../hooks/useDrafts';
import { messages } from '../i18n/messages';
import { markProjectSubmissionSuccess } from '../utils/submissionTracking';
import {
  BasicInfoStep,
  ObjectivesStep,
  SDGStep,
  TargetAudienceStep,
  BudgetStep,
  MilestoneStep,
  DocumentStep,
  ImageUploadStep,
  VideoStep,
  type ProjectFormData,
  type MilestoneFormData,
  type DocumentFormData
} from '../components/forms/project-registration';

const ProjectRegistration = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { id } = useParams<{ id: string }>();
  
  // Draft functionality
  const { createDraft, updateDraft, submitDraft } = useDrafts();
  const [currentDraftId, setCurrentDraftId] = useState<number | null>(null);
  const [isDraftMode, setIsDraftMode] = useState(false);
  
  // Submitted project edit functionality
  const [isEditingSubmittedProject, setIsEditingSubmittedProject] = useState(false);
  const [originalProject, setOriginalProject] = useState<any>(null);
  
  // Form state
  const [formData, setFormData] = useState<ProjectFormData>({
    project_name: '',
    executive_summary: '',
    general_objective: '',
    specific_objectives: [''],
    primary_impact_area: '',
    sdgs: [], // NEW: SDG selection
    project_city: '',
    project_state: '',
    project_country: 'Brasil',
    full_description: '',
    target_audience_profile: '',
    estimated_beneficiaries: '',
    methodology: '',
    start_date: '',
    end_date: '',
    duration_months: '',
    timeline_description: '',
    success_indicators: [''],
    total_amount_requested: '',
    has_other_funding_sources: false,
    other_funding_description: '',
    other_funding_amount: '',
    preferred_disbursement_method: 'by_phases',
    disbursement_notes: '',
    milestones: [],
    documents: [],
    project_images: [],
    promotional_video_url: '',
    promotional_video_platform: '',
    promotional_video_embed_id: '',
    promotional_video_description: ''
  });

  // UI state
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const totalSteps = 9; // Updated to include SDG step

  // Performance optimization: Convert formData to API format for auto-save
  const apiFormData = useMemo(() => {
    // Helper function to validate and clean dates - returns empty string for invalid dates
    const validateDate = (dateStr: string): string => {
      if (!dateStr || dateStr.trim() === '') return '';
      const date = new Date(dateStr);
      return isNaN(date.getTime()) ? '' : dateStr;
    };

    return {
      ...formData,
      estimated_beneficiaries: formData.estimated_beneficiaries === '' ? undefined : formData.estimated_beneficiaries,
      total_amount_requested: formData.total_amount_requested === '' ? undefined : formData.total_amount_requested,
      other_funding_amount: formData.other_funding_amount === '' ? undefined : formData.other_funding_amount,
      duration_months: formData.duration_months === '' ? undefined : formData.duration_months,
      // Sanitize date fields to prevent invalid date formats
      start_date: validateDate(formData.start_date),
      end_date: validateDate(formData.end_date),
      // Sanitize video fields - convert empty strings to undefined to avoid validation errors
      promotional_video_url: formData.promotional_video_url?.trim() || undefined,
      promotional_video_platform: formData.promotional_video_platform?.trim() || undefined,
      promotional_video_embed_id: formData.promotional_video_embed_id?.trim() || undefined,
      promotional_video_description: formData.promotional_video_description?.trim() || undefined,
      // Clean milestone dates as well
      milestones: formData.milestones.map(milestone => ({
        ...milestone,
        planned_date: validateDate(milestone.planned_date)
      }))
    };
  }, [formData]);

  // Auto-save draft functionality (only for draft projects)
  const { isAutoSaving, lastSaved, createdDraftId, resetCreatedDraftId } = useAutoSaveDraft(
    isEditingSubmittedProject ? {} : apiFormData, // Completely disable auto-save for submitted projects
    isDraftMode && !isEditingSubmittedProject ? currentDraftId : null, // Disable auto-save for submitted projects
    updateDraft,
    createDraft,
    3000 // Auto-save delay
  );

  // Submitted project edit functionality (manual save only)
  const { isSaving: isSavingSubmittedProject, hasUnsavedChanges, saveProject, discardChanges } = useSubmittedProjectEdit(
    originalProject,
    apiFormData
  );

  // Update currentDraftId when a new draft is created by auto-save (only for draft mode)
  useEffect(() => {
    if (createdDraftId && createdDraftId !== currentDraftId && !isEditingSubmittedProject) {
      setCurrentDraftId(createdDraftId);
      setIsDraftMode(true);
      console.log(`Auto-saved: Created new draft with ID ${createdDraftId}`);
      // Reset the createdDraftId to prevent this effect from firing again
      resetCreatedDraftId();
    }
  }, [createdDraftId, currentDraftId, resetCreatedDraftId, isEditingSubmittedProject]);

  // Memoized callbacks for performance
  const loadProjectData = useCallback(async (projectId: number) => {
    try {
      const project = await projectApi.getById(projectId);
      
      if (project.status === 'draft') {
        setCurrentDraftId(projectId);
        setIsDraftMode(true);
        setIsEditingSubmittedProject(false);
        setOriginalProject(null);
      } else {
        // Editing a submitted/approved project
        const editableStatuses = ['submitted', 'approved', 'under_review', 'rejected'];
        if (editableStatuses.includes(project.status)) {
          setCurrentDraftId(null);
          setIsDraftMode(false);
          setIsEditingSubmittedProject(true);
          setOriginalProject(project);
        } else {
          alert('Este projeto não pode ser editado no status atual.');
          navigate(`/projects/${projectId}`);
          return;
        }
      }
        
      // Convert project data to form format
      setFormData({
        project_name: project.name || '',
        executive_summary: project.executiveSummary || '',
        general_objective: project.generalObjective || '',
        specific_objectives: project.specificObjectives.length > 0 ? project.specificObjectives : [''],
        primary_impact_area: project.primaryImpactArea || '',
        sdgs: project.sdgs || [], // Load SDGs from project
        project_city: project.projectCity || '',
        project_state: project.projectState || '',
        project_country: project.projectCountry || 'Brasil',
        full_description: project.description || '',
        target_audience_profile: project.targetAudienceProfile || '',
        estimated_beneficiaries: project.estimatedBeneficiaries || '',
        methodology: project.methodology || '',
        start_date: project.startDate ? (
          (() => {
            const date = new Date(project.startDate);
            return isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
          })()
        ) : '',
        end_date: project.endDate ? (
          (() => {
            const date = new Date(project.endDate);
            return isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
          })()
        ) : '',
        duration_months: project.durationMonths || '',
        timeline_description: (project as any).timelineDescription || '',
        success_indicators: project.successIndicators.length > 0 ? project.successIndicators : [''],
        total_amount_requested: project.totalAmountRequested || '',
        has_other_funding_sources: project.hasOtherFundingSources || false,
        other_funding_description: project.otherFundingDescription || '',
        other_funding_amount: project.otherFundingAmount || '',
        preferred_disbursement_method: project.preferredDisbursementMethod || 'by_phases',
        disbursement_notes: project.disbursementNotes || '',
        milestones: project.milestones?.map((m: any) => ({
          milestone_name: m.milestoneName,
          milestone_description: m.milestoneDescription || '',
          planned_date: m.plannedDate ? (
            (() => {
              const date = new Date(m.plannedDate);
              return isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
            })()
          ) : '',
          deliverables: m.deliverables || [],
          notes: m.notes || ''
        })) || [],
        documents: project.documents?.map((d: any) => ({
          document_name: d.documentName,
          document_type: d.documentType,
          description: d.description || '',
          is_public: d.isPublic,
          version: d.version,
          file: undefined, // File will be set if document has actual file
          hasFile: d.documentUrl && d.documentUrl !== '', // Track if document has file
          documentId: d.id // Store ID for potential file uploads
        })) || [],
        project_images: project.images?.map((img: any) => ({
          id: img.id,
          file: undefined, // Will be undefined for existing images
          url: img.url && img.url !== '' ? img.url : null, // Only set URL if image has actual file
          altText: img.altText || '',
          isPrimary: img.isPrimary || false,
          hasFile: img.url && img.url !== '', // Track if image has file
          imageId: img.id // Store ID for potential file uploads
        })) || [],
        promotional_video_url: project.promotionalVideoUrl || '',
        promotional_video_platform: project.promotionalVideoPlatform || '',
        promotional_video_embed_id: project.promotionalVideoEmbedId || '',
        promotional_video_description: project.promotionalVideoDescription || ''
      });
    } catch (error) {
      console.error('Error loading project:', error);
      alert('Erro ao carregar projeto');
    }
  }, [navigate]);

  // Load draft data when component mounts
  useEffect(() => {
    // Check if we're in edit mode via URL parameter (/projects/:id/edit)
    if (id) {
      const parsedId = parseInt(id);
      if (!isNaN(parsedId) && parsedId > 0) {
        loadProjectData(parsedId);
      } else {
        console.error('Invalid project ID in URL:', id);
        alert('ID de projeto inválido na URL');
        navigate('/projects/new');
      }
    } else {
      // Check for draft parameter (?draft=id)
      const draftId = searchParams.get('draft');
      if (draftId) {
        const parsedDraftId = parseInt(draftId);
        if (!isNaN(parsedDraftId) && parsedDraftId > 0) {
          loadProjectData(parsedDraftId);
        } else {
          console.error('Invalid draft ID in URL parameter:', draftId);
          alert('ID de rascunho inválido');
          navigate('/projects/new');
        }
      }
    }
  }, [id, searchParams, loadProjectData, navigate]);

  const handleInputChange = useCallback((field: keyof ProjectFormData, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const markFieldAsTouched = useCallback((field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  // Array manipulation handlers - memoized for performance
  const handleObjectiveChange = useCallback((index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      specific_objectives: prev.specific_objectives.map((obj, i) => i === index ? value : obj)
    }));
  }, []);

  const addObjective = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      specific_objectives: [...prev.specific_objectives, '']
    }));
  }, []);

  const removeObjective = useCallback((index: number) => {
    setFormData(prev => ({
      ...prev,
      specific_objectives: prev.specific_objectives.filter((_, i) => i !== index)
    }));
  }, []);

  const handleIndicatorChange = useCallback((index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      success_indicators: prev.success_indicators.map((indicator, i) => i === index ? value : indicator)
    }));
  }, []);

  const addIndicator = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      success_indicators: [...prev.success_indicators, '']
    }));
  }, []);

  const removeIndicator = useCallback((index: number) => {
    setFormData(prev => ({
      ...prev,
      success_indicators: prev.success_indicators.filter((_, i) => i !== index)
    }));
  }, []);

  // SDG handlers
  const handleSDGsChange = useCallback((sdgs: string[]) => {
    setFormData(prev => ({ ...prev, sdgs }));
  }, []);

  const handleDateChange = useCallback((field: 'start_date' | 'end_date', value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Auto-calculate duration when both dates are set
      if (newData.start_date && newData.end_date) {
        const duration = calculateDuration(newData.start_date, newData.end_date);
        newData.duration_months = duration;
      }
      
      return newData;
    });
  }, []);

  const calculateDuration = useCallback((startDate: string, endDate: string): number => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (end <= start) return 0;
    
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.ceil(diffDays / 30); // Convert to months
  }, []);

  // Milestone handlers
  const handleMilestoneChange = useCallback((index: number, field: keyof MilestoneFormData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) => 
        i === index ? { ...milestone, [field]: value } : milestone
      )
    }));
  }, []);

  const addMilestone = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      milestones: [...prev.milestones, {
        milestone_name: '',
        milestone_description: '',
        planned_date: '',
        deliverables: [''],
        notes: ''
      }]
    }));
  }, []);

  const removeMilestone = useCallback((index: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index)
    }));
  }, []);

  const handleMilestoneDeliverableChange = useCallback((milestoneIndex: number, deliverableIndex: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex
          ? {
              ...milestone,
              deliverables: milestone.deliverables.map((del, j) => j === deliverableIndex ? value : del)
            }
          : milestone
      )
    }));
  }, []);

  const addMilestoneDeliverable = useCallback((milestoneIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex
          ? { ...milestone, deliverables: [...milestone.deliverables, ''] }
          : milestone
      )
    }));
  }, []);

  const removeMilestoneDeliverable = useCallback((milestoneIndex: number, deliverableIndex: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === milestoneIndex
          ? { ...milestone, deliverables: milestone.deliverables.filter((_, j) => j !== deliverableIndex) }
          : milestone
      )
    }));
  }, []);

  // Document handlers
  const handleDocumentChange = useCallback((index: number, field: keyof DocumentFormData, value: string | boolean | File) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.map((doc, i) => 
        i === index ? { ...doc, [field]: value } : doc
      )
    }));
  }, []);

  const addDocument = useCallback((initialData?: Partial<DocumentFormData>) => {
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, {
        document_name: '',
        document_type: '',
        description: '',
        is_public: false,
        version: '1.0',
        ...initialData
      }]
    }));
  }, []);

  const removeDocument = useCallback((index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  }, []);

  // Validation functions - memoized for performance
  const validateStep1 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.project_name.trim()) {
      stepErrors.project_name = messages.projectRegistration.errors.nameRequired;
    } else if (formData.project_name.trim().length < 3) {
      stepErrors.project_name = 'O nome do projeto deve ter pelo menos 3 caracteres';
    } else if (formData.project_name.trim().length > 255) {
      stepErrors.project_name = 'O nome do projeto deve ter no máximo 255 caracteres';
    }
    
    if (!formData.executive_summary.trim()) {
      stepErrors.executive_summary = messages.projectRegistration.errors.executiveSummaryRequired;
    } else if (formData.executive_summary.trim().length < 50) {
      stepErrors.executive_summary = 'O resumo executivo deve ter pelo menos 50 caracteres';
    } else if (formData.executive_summary.length > 500) {
      stepErrors.executive_summary = messages.projectRegistration.errors.executiveSummaryTooLong;
    }
    
    if (!formData.primary_impact_area) {
      stepErrors.primary_impact_area = messages.projectRegistration.errors.impactAreaRequired;
    }
    
    if (!formData.project_city.trim()) {
      stepErrors.project_city = messages.projectRegistration.errors.cityRequired;
    } else if (formData.project_city.trim().length > 100) {
      stepErrors.project_city = 'A cidade deve ter no máximo 100 caracteres';
    }
    
    if (!formData.project_state) {
      stepErrors.project_state = messages.projectRegistration.errors.stateRequired;
    } else if (formData.project_state.length > 50) {
      stepErrors.project_state = 'O estado deve ter no máximo 50 caracteres';
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.project_name, formData.executive_summary, formData.primary_impact_area, formData.project_city, formData.project_state]);

  const validateStep2 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.general_objective.trim()) {
      stepErrors.general_objective = messages.projectRegistration.errors.generalObjectiveRequired;
    } else if (formData.general_objective.trim().length < 20) {
      stepErrors.general_objective = 'O objetivo geral deve ter pelo menos 20 caracteres';
    }
    
    const validObjectives = formData.specific_objectives.filter(obj => obj.trim());
    if (validObjectives.length === 0) {
      stepErrors.specific_objectives = messages.projectRegistration.errors.specificObjectivesRequired;
    }
    
    if (!formData.full_description.trim()) {
      stepErrors.full_description = messages.projectRegistration.errors.fullDescriptionRequired;
    } else if (formData.full_description.trim().length < 100) {
      stepErrors.full_description = 'A descrição completa deve ter pelo menos 100 caracteres';
    }
    
    if (!formData.methodology.trim()) {
      stepErrors.methodology = messages.projectRegistration.errors.methodologyRequired;
    } else if (formData.methodology.trim().length < 50) {
      stepErrors.methodology = 'A metodologia deve ter pelo menos 50 caracteres';
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.general_objective, formData.specific_objectives, formData.full_description, formData.methodology]);

  const validateStep3 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // SDG validation - require at least 1 SDG, maximum 5
    if (formData.sdgs.length === 0) {
      stepErrors.sdgs = 'Selecione pelo menos 1 ODS relevante para seu projeto';
    } else if (formData.sdgs.length > 5) {
      stepErrors.sdgs = 'Selecione no máximo 5 ODS para manter o foco do projeto';
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.sdgs]);

  const validateStep4 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.target_audience_profile.trim()) {
      stepErrors.target_audience_profile = messages.projectRegistration.errors.targetAudienceRequired;
    } else if (formData.target_audience_profile.trim().length < 30) {
      stepErrors.target_audience_profile = 'O perfil do público-alvo deve ter pelo menos 30 caracteres';
    }
    
    if (!formData.estimated_beneficiaries) {
      stepErrors.estimated_beneficiaries = messages.projectRegistration.errors.beneficiariesRequired;
    } else {
      const beneficiaries = typeof formData.estimated_beneficiaries === 'string' ? 
        parseInt(formData.estimated_beneficiaries) : formData.estimated_beneficiaries;
      if (isNaN(beneficiaries) || beneficiaries <= 0) {
        stepErrors.estimated_beneficiaries = 'O número de beneficiários deve ser um número positivo válido';
      }
    }
    
    if (!formData.start_date) {
      stepErrors.start_date = messages.projectRegistration.errors.startDateRequired;
    } else {
      const startDate = new Date(formData.start_date);
      if (isNaN(startDate.getTime())) {
        stepErrors.start_date = 'Data de início deve ser válida';
      }
    }
    
    if (!formData.end_date) {
      stepErrors.end_date = messages.projectRegistration.errors.endDateRequired;
    } else {
      const endDate = new Date(formData.end_date);
      if (isNaN(endDate.getTime())) {
        stepErrors.end_date = 'Data de término deve ser válida';
      }
    }
    
    if (formData.start_date && formData.end_date) {
      const startDate = new Date(formData.start_date);
      const endDate = new Date(formData.end_date);
      if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate <= startDate) {
        stepErrors.end_date = messages.projectRegistration.errors.endDateInvalid;
      }
    }
    
    const validIndicators = formData.success_indicators.filter(indicator => indicator.trim());
    if (validIndicators.length === 0) {
      stepErrors.success_indicators = messages.projectRegistration.errors.successIndicatorsRequired;
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.target_audience_profile, formData.estimated_beneficiaries, formData.start_date, formData.end_date, formData.success_indicators]);

  const validateStep5 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.total_amount_requested) {
      stepErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountRequired;
    } else {
      const amount = typeof formData.total_amount_requested === 'string' ? 
        parseFloat(formData.total_amount_requested) : formData.total_amount_requested;
      if (isNaN(amount) || amount <= 0) {
        stepErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountInvalid;
      } else if (amount > 10000000) {
        stepErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountTooHigh;
      }
    }
    
    if (!formData.preferred_disbursement_method) {
      stepErrors.preferred_disbursement_method = messages.projectRegistration.errors.disbursementMethodRequired;
    }
    
    if (formData.has_other_funding_sources && !formData.other_funding_description.trim()) {
      stepErrors.other_funding_description = messages.projectRegistration.errors.otherFundingDescriptionRequired;
    }
    
    // Validate other funding amount if provided
    if (formData.other_funding_amount) {
      const otherAmount = typeof formData.other_funding_amount === 'string' ? 
        parseFloat(formData.other_funding_amount) : formData.other_funding_amount;
      if (isNaN(otherAmount) || otherAmount < 0) {
        stepErrors.other_funding_amount = 'O valor de outras fontes deve ser um número válido (0 ou positivo)';
      }
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.total_amount_requested, formData.preferred_disbursement_method, formData.has_other_funding_sources, formData.other_funding_description, formData.other_funding_amount]);

  const validateStep6 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Milestone validation - if milestones exist, validate required fields
    formData.milestones.forEach((milestone, index) => {
      if (milestone.milestone_name || milestone.milestone_description || milestone.planned_date) {
        // If any field is filled, validate required fields
        if (!milestone.milestone_name?.trim()) {
          stepErrors[`milestones.${index}.milestone_name`] = 'Nome do marco é obrigatório';
        }
        
        if (milestone.planned_date && milestone.planned_date.trim()) {
          const plannedDate = new Date(milestone.planned_date);
          if (isNaN(plannedDate.getTime())) {
            stepErrors[`milestones.${index}.planned_date`] = 'Data deve ser válida';
          }
        }
      }
    });

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.milestones]);

  const validateStep7 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Document validation - check each document has required fields if any documents exist
    formData.documents.forEach((doc, index) => {
      if (!doc.document_name.trim()) {
        stepErrors[`documents.${index}.document_name`] = messages.projectRegistration.errors.documentNameRequired;
      }
      if (!doc.document_type) {
        stepErrors[`documents.${index}.document_type`] = messages.projectRegistration.errors.documentTypeRequired;
      }
    });

    // Mark document fields as touched when there are errors
    if (Object.keys(stepErrors).length > 0) {
      setTouched(prev => {
        const newTouched = { ...prev };
        formData.documents.forEach((_, index) => {
          newTouched[`documents.${index}.document_name`] = true;
          newTouched[`documents.${index}.document_type`] = true;
        });
        return newTouched;
      });
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.documents]);

  const validateStep8 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Image validation is optional, so just return true for now
    // Images are validated in the ImageUploadStep component

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.project_images]);

  const validateStep9 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Video validation is optional, so just return true for now
    // Video URL validation happens in the VideoStep component

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.promotional_video_url]);

  const validateAllSteps = useCallback((): boolean => {
    return validateStep1() && validateStep2() && validateStep3() && validateStep4() && validateStep5() && validateStep6() && validateStep7() && validateStep8() && validateStep9();
  }, [validateStep1, validateStep2, validateStep3, validateStep4, validateStep5, validateStep6, validateStep7, validateStep8, validateStep9]);

  const getFieldsForStep = useCallback((step: number): string[] => {
    switch (step) {
      case 1: return ['project_name', 'executive_summary', 'primary_impact_area', 'project_city', 'project_state'];
      case 2: return ['general_objective', 'specific_objectives', 'full_description', 'methodology'];
      case 3: return ['sdgs']; // NEW: SDG selection step
      case 4: return ['target_audience_profile', 'estimated_beneficiaries', 'start_date', 'end_date', 'success_indicators'];
      case 5: return ['total_amount_requested', 'preferred_disbursement_method'];
      case 6: return ['milestones'];
      case 7: {
        const documentFields: string[] = [];
        formData.documents.forEach((_, index) => {
          documentFields.push(`documents.${index}.document_name`);
          documentFields.push(`documents.${index}.document_type`);
        });
        return documentFields;
      }
      case 8: return ['project_images'];
      case 9: return ['promotional_video_url'];
      default: return [];
    }
  }, [formData.documents]);

  const getFieldProps = useCallback((field: string) => ({
    onBlur: () => markFieldAsTouched(field),
    error: touched[field] && !!errors[field]
  }), [touched, errors, markFieldAsTouched]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    // Validate current step
    const stepValidators = [null, validateStep1, validateStep2, validateStep3, validateStep4, validateStep5, validateStep6, validateStep7, validateStep8];
    const isValid = stepValidators[currentStep]?.() ?? true;
    
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      // Mark all fields in current step as touched to show errors
      const fieldsToTouch = getFieldsForStep(currentStep);
      setTouched(prev => {
        const newTouched = { ...prev };
        fieldsToTouch.forEach(field => {
          newTouched[field] = true;
        });
        return newTouched;
      });
    }
  }, [currentStep, totalSteps, validateStep1, validateStep2, validateStep3, validateStep4, validateStep5, validateStep6, validateStep7, validateStep8, getFieldsForStep]);

  const handlePrevious = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  // Add step navigation handler for clickable steps
  const handleStepClick = useCallback((stepNumber: number) => {
    // Allow navigation to any step
    setCurrentStep(stepNumber);
  }, []);

  const handleSaveDraft = useCallback(async () => {
    setIsSavingDraft(true);
    try {
      if (currentDraftId) {
        await updateDraft(currentDraftId, apiFormData);
        alert(messages.projectRegistration.success.draftUpdated);
      } else {
        const newDraft = await createDraft(apiFormData);
        if (newDraft) {
          setCurrentDraftId(newDraft.id);
          setIsDraftMode(true);
        }
        alert(messages.projectRegistration.success.draftSaved);
      }
    } catch (error) {
      console.error('Error saving draft:', error);
      alert(messages.common.error);
    } finally {
      setIsSavingDraft(false);
    }
  }, [currentDraftId, apiFormData, updateDraft, createDraft]);

  // Manual save for submitted projects
  const handleSaveSubmittedProject = useCallback(async () => {
    if (!originalProject) return;
    
    try {
      const saved = await saveProject(originalProject.id, apiFormData);
      if (saved) {
        markProjectSubmissionSuccess(saved.id);
        navigate(`/projects/${saved.id}/success`);
      }
    } catch (error) {
      console.error('Error saving submitted project:', error);
      alert('Erro ao salvar projeto. Tente novamente.');
    }
  }, [originalProject, apiFormData, saveProject, navigate]);

  // Handle browser back/close for unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isEditingSubmittedProject && hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'Você tem alterações não salvas. Deseja realmente sair?';
        return e.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isEditingSubmittedProject, hasUnsavedChanges]);

  const handleSubmitDraft = useCallback(async () => {
    if (!currentDraftId) return;
    
    if (!validateAllSteps()) {
      alert(messages.projectRegistration.validation.correctErrors);
      return;
    }
    
    setIsSubmitting(true);
    try {
      await submitDraft(currentDraftId);
      markProjectSubmissionSuccess(currentDraftId);
      navigate(`/projects/${currentDraftId}/success`);
    } catch (error: any) {
      console.error('Error submitting draft:', error);
      
      // Handle validation errors and map them to form fields
      if (error.response && error.response.data) {
        const responseData = error.response.data;
        
        if (responseData.message && Array.isArray(responseData.message)) {
          // Parse validation errors and map to form fields
          const fieldErrors: Record<string, string> = {};
          
          responseData.message.forEach((errorMsg: string) => {
            // Map backend validation messages to form fields
                         if (errorMsg.includes('total_amount_requested must not be greater than')) {
               fieldErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountTooHigh;
               setCurrentStep(4);
            } else if (errorMsg.includes('total_amount_requested')) {
              fieldErrors.total_amount_requested = 'Valor solicitado inválido';
              setCurrentStep(4);
            } else if (errorMsg.includes('estimated_beneficiaries')) {
              fieldErrors.estimated_beneficiaries = 'Número de beneficiários inválido';
              setCurrentStep(3);
            } else if (errorMsg.includes('project_name')) {
              fieldErrors.project_name = 'Nome do projeto inválido';
              setCurrentStep(1);
            } else if (errorMsg.includes('executive_summary')) {
              fieldErrors.executive_summary = 'Resumo executivo inválido';
              setCurrentStep(1);
            }
          });
          
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(prev => ({ ...prev, ...fieldErrors }));
            setTouched(prev => {
              const newTouched = { ...prev };
              Object.keys(fieldErrors).forEach(field => {
                newTouched[field] = true;
              });
              return newTouched;
            });
            alert('Por favor, corrija os erros destacados no formulário.');
            return;
          }
        }
        
        // Fallback to generic error message
        let errorMessage = messages.common.error;
        if (responseData.message) {
          if (Array.isArray(responseData.message)) {
            errorMessage = `Erro de validação: ${responseData.message.join(', ')}`;
          } else {
            errorMessage = `Erro: ${responseData.message}`;
          }
        }
        alert(errorMessage);
      } else {
        alert(messages.common.error);
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [currentDraftId, validateAllSteps, submitDraft, navigate]);

  const handleSubmit = useCallback(async () => {
    if (!validateAllSteps()) {
      alert(messages.projectRegistration.validation.correctErrorsRegister);
      return;
    }

    setIsSubmitting(true);
    try {
      // Ensure required fields are present and properly typed
      const submitData = {
        project_name: formData.project_name,
        executive_summary: formData.executive_summary,
        general_objective: formData.general_objective,
        specific_objectives: formData.specific_objectives.filter(obj => obj.trim()),
        primary_impact_area: formData.primary_impact_area,
        sdgs: formData.sdgs, // Include SDG data
        project_city: formData.project_city,
        project_state: formData.project_state,
        project_country: formData.project_country,
        full_description: formData.full_description,
        target_audience_profile: formData.target_audience_profile,
        methodology: formData.methodology,
        success_indicators: formData.success_indicators.filter(ind => ind.trim()),
        total_amount_requested: Number(formData.total_amount_requested),
        estimated_beneficiaries: formData.estimated_beneficiaries ? Number(formData.estimated_beneficiaries) : undefined,
        start_date: formData.start_date || undefined,
        end_date: formData.end_date || undefined,
        duration_months: formData.duration_months ? Number(formData.duration_months) : undefined,
        timeline_description: formData.timeline_description || undefined,
        has_other_funding_sources: formData.has_other_funding_sources,
        other_funding_description: formData.other_funding_description || undefined,
        other_funding_amount: formData.other_funding_amount ? Number(formData.other_funding_amount) : undefined,
        preferred_disbursement_method: formData.preferred_disbursement_method || undefined,
        disbursement_notes: formData.disbursement_notes || undefined,
        milestones: formData.milestones.map(m => ({
          milestone_name: m.milestone_name,
          milestone_description: m.milestone_description || undefined,
          planned_date: m.planned_date,
          deliverables: m.deliverables.filter(d => d.trim()),
          notes: m.notes || undefined
        })),
        documents: formData.documents.map(d => ({
          document_name: d.document_name,
          document_type: d.document_type,
          description: d.description || undefined,
          is_public: d.is_public,
          version: d.version
        })),
        
        // Promotional Video
        promotional_video_url: formData.promotional_video_url || undefined,
        promotional_video_platform: formData.promotional_video_platform || undefined,
        promotional_video_embed_id: formData.promotional_video_embed_id || undefined,
        promotional_video_description: formData.promotional_video_description || undefined
      };

      console.log('Sending project data:', submitData);
      const createdProject = await projectApi.create(submitData);
      markProjectSubmissionSuccess(createdProject.id);
      
      // Upload images if any
      if (formData.project_images && formData.project_images.length > 0) {
        try {
          console.log('📸 Uploading project images...');
          // Filter out images without files and create corresponding arrays
          const imagesWithFiles = formData.project_images.filter(img => img.file);
          const imageFiles = imagesWithFiles.map(img => img.file!); // Use non-null assertion since we filtered
          const imageData = imagesWithFiles.map(img => ({
            altText: img.altText,
            isPrimary: img.isPrimary,
          }));
          
          if (imageFiles.length > 0) {
            const uploadedImages = await projectApi.images.upload(createdProject.id, imageFiles, imageData);
            console.log('Images uploaded successfully:', uploadedImages);
          }
        } catch (imageError) {
          console.error('Error uploading images:', imageError);
          // Don't fail the whole submission if image upload fails
          alert('Projeto criado com sucesso, mas houve um erro ao enviar algumas imagens. Você pode adicioná-las posteriormente.');
        }
      }

      // Upload files for documents that have files
      if (formData.documents && formData.documents.length > 0) {
        try {
          console.log('📄 Uploading project document files...');
          
          const documentsWithFiles = formData.documents.filter(doc => doc.file);
          
          for (const documentData of documentsWithFiles) {
            if (documentData.file) {
              console.log(`📤 Uploading document: ${documentData.document_name}`);
              
              // Use direct upload method (same as draft uploads)
              await projectApi.documents.upload(createdProject.id, documentData.file, {
                document_name: documentData.document_name,
                document_type: documentData.document_type,
                description: documentData.description,
                is_public: documentData.is_public,
                version: documentData.version,
              });
              
              console.log(`Uploaded document: ${documentData.document_name}`);
            } else {
              console.warn(`Document ${documentData.document_name} has no file attached`);
            }
          }
          
          console.log('Document files uploaded successfully');
        } catch (documentError) {
          console.error('Error uploading document files:', documentError);
          // Don't fail the whole submission if document upload fails
          alert('Projeto criado com sucesso, mas houve um erro ao enviar alguns documentos. Você pode adicioná-los posteriormente.');
        }
      }
      
      navigate(`/projects/${createdProject.id}/success`);
    } catch (error: any) {
      console.error('Error submitting project:', error);
      
      // Handle validation errors and map them to form fields
      if (error.response && error.response.data) {
        const responseData = error.response.data;
        
        if (responseData.message && Array.isArray(responseData.message)) {
          // Parse validation errors and map to form fields
          const fieldErrors: Record<string, string> = {};
          
          responseData.message.forEach((errorMsg: string) => {
            // Map backend validation messages to form fields
                         if (errorMsg.includes('total_amount_requested must not be greater than')) {
               fieldErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountTooHigh;
              // Navigate to budget step to show the error
              setCurrentStep(4);
            } else if (errorMsg.includes('total_amount_requested')) {
              fieldErrors.total_amount_requested = 'Valor solicitado inválido';
              setCurrentStep(4);
            } else if (errorMsg.includes('estimated_beneficiaries')) {
              fieldErrors.estimated_beneficiaries = 'Número de beneficiários inválido';
              setCurrentStep(3);
            } else if (errorMsg.includes('project_name')) {
              fieldErrors.project_name = 'Nome do projeto inválido';
              setCurrentStep(1);
            } else if (errorMsg.includes('executive_summary')) {
              fieldErrors.executive_summary = 'Resumo executivo inválido';
              setCurrentStep(1);
            }
            // Add more field mappings as needed
          });
          
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(prev => ({ ...prev, ...fieldErrors }));
            setTouched(prev => {
              const newTouched = { ...prev };
              Object.keys(fieldErrors).forEach(field => {
                newTouched[field] = true;
              });
              return newTouched;
            });
            alert('Por favor, corrija os erros destacados no formulário.');
            return;
          }
        }
        
        // Fallback to generic error message
        let errorMessage = messages.common.error;
        if (responseData.message) {
          if (Array.isArray(responseData.message)) {
            errorMessage = `Erro de validação: ${responseData.message.join(', ')}`;
          } else {
            errorMessage = `Erro: ${responseData.message}`;
          }
        }
        alert(errorMessage);
      } else {
        alert(messages.common.error);
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [validateAllSteps, formData, navigate]);

  const handleGoBack = async () => {
    if (isEditingSubmittedProject) {
      const canLeave = await discardChanges();
      if (canLeave) {
        navigate(-1);
      }
    } else {
      navigate(-1);
    }
  };

  // Step indicator - memoized for performance
  const renderStepIndicator = useMemo(() => {
    const getStepStatus = (stepNumber: number) => {
      if (stepNumber < currentStep) return 'completed';
      if (stepNumber === currentStep) return 'current';
      return 'upcoming';
    };

    // Fixed step names to include all 9 steps with correct alignment after SDG step insertion
    const steps = [
      'Informações Básicas',    // Step 1
      'Objetivos',              // Step 2
      'ODS (SDGs)',             // Step 3 - NEW: SDG selection step  
      'Público-Alvo',           // Step 4 - Target Audience
      'Orçamento',              // Step 5 - Budget
      'Marcos',                 // Step 6 - Milestones
      'Documentos',             // Step 7 - Documents
      'Imagens',                // Step 8 - Images
      'Vídeo Promocional'       // Step 9 - Video
    ];

    return (
      <div className="mb-8">
        {/* Current Step Label */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-navy-900">
            {steps[currentStep - 1]}
          </h3>
          <p className="text-sm text-navy-600 mt-1">
            Passo {currentStep} de {totalSteps}
          </p>
        </div>
        
        {/* Step Indicators - Unified Responsive Layout */}
        <div className="overflow-x-auto">
          <div className="flex items-center justify-center min-w-fit px-2 py-2">
            {steps.map((stepName, index) => {
              const stepNumber = index + 1;
              const status = getStepStatus(stepNumber);
              
              return (
                <div key={stepNumber} className="flex items-center flex-shrink-0">
                  <div 
                    className={`
                      flex items-center justify-center rounded-full border-2 font-medium cursor-pointer transition-all duration-200 hover:scale-105
                      w-8 h-8 text-xs sm:w-10 sm:h-10 sm:text-sm
                      ${status === 'completed' ? 'bg-navy-700 border-navy-700 text-white hover:bg-navy-800' : ''}
                      ${status === 'current' ? 'bg-white border-navy-700 text-navy-700 hover:bg-navy-50' : ''}
                      ${status === 'upcoming' ? 'bg-gray-100 border-gray-300 text-gray-500 hover:bg-gray-200 hover:border-gray-400' : ''}
                    `}
                    onClick={() => handleStepClick(stepNumber)}
                    title={`Ir para: ${stepName}`}
                  >
                    {status === 'completed' ? '✓' : stepNumber}
                  </div>
                  {stepNumber !== totalSteps && (
                    <div className={`h-0.5 mx-1 sm:mx-2 ${
                      status === 'completed' ? 'bg-navy-700' : 'bg-gray-200'
                    } w-3 sm:w-6`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Step Navigation Helper Text */}
        <div className="text-center mt-4">
          <p className="text-xs text-gray-500">
                          Clique em qualquer passo para navegar diretamente
          </p>
        </div>
      </div>
    );
  }, [currentStep, totalSteps, handleStepClick]);

  // Render current step - memoized components for performance
  const renderCurrentStep = useMemo(() => {
    const commonProps = {
      formData,
      errors,
      touched,
      onInputChange: handleInputChange,
      onMarkFieldAsTouched: markFieldAsTouched,
      getFieldProps
    };

    switch (currentStep) {
      case 1:
        return <BasicInfoStep {...commonProps} />;
      case 2:
        return (
          <ObjectivesStep
            {...commonProps}
            onObjectiveChange={handleObjectiveChange}
            onAddObjective={addObjective}
            onRemoveObjective={removeObjective}
          />
        );
      case 3:
        return (
          <SDGStep
            {...commonProps}
            onSDGsChange={handleSDGsChange}
          />
        );
      case 4:
        return (
          <TargetAudienceStep
            {...commonProps}
            onIndicatorChange={handleIndicatorChange}
            onAddIndicator={addIndicator}
            onRemoveIndicator={removeIndicator}
            onDateChange={handleDateChange}
          />
        );
      case 5:
        return <BudgetStep {...commonProps} />;
      case 6:
        return (
          <MilestoneStep
            {...commonProps}
            onMilestoneChange={handleMilestoneChange}
            onAddMilestone={addMilestone}
            onRemoveMilestone={removeMilestone}
            onMilestoneDeliverableChange={handleMilestoneDeliverableChange}
            onAddMilestoneDeliverable={addMilestoneDeliverable}
            onRemoveMilestoneDeliverable={removeMilestoneDeliverable}
          />
        );
      case 7:
        return (
          <DocumentStep
            {...commonProps}
            onDocumentChange={handleDocumentChange}
            onAddDocument={addDocument}
            onRemoveDocument={removeDocument}
          />
        );
      case 8:
        return (
          <ImageUploadStep
            {...commonProps}
          />
        );
      case 9:
        return (
          <VideoStep
            {...commonProps}
          />
        );
      default:
        return null;
    }
  }, [
    currentStep,
    formData,
    errors,
    touched,
    handleInputChange,
    markFieldAsTouched,
    getFieldProps,
    handleObjectiveChange,
    addObjective,
    removeObjective,
    handleSDGsChange,
    handleIndicatorChange,
    addIndicator,
    removeIndicator,
    handleDateChange,
    handleMilestoneChange,
    addMilestone,
    removeMilestone,
    handleMilestoneDeliverableChange,
    addMilestoneDeliverable,
    removeMilestoneDeliverable,
    handleDocumentChange,
    addDocument,
    removeDocument
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900/5 via-primary-500/3 to-primary-500/5 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Card className="p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-between mb-6">
              {/* Back button */}
              <Button
                variant="outline"
                onClick={handleGoBack}
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Voltar</span>
              </Button>

              {/* Spacer to center the title */}
              <div className="w-24"></div>
            </div>

            <h1 className={`${designSystem.heading.h1} mb-4`}>
              {isEditingSubmittedProject 
                ? 'Editar Projeto' 
                : isDraftMode 
                  ? 'Editar Rascunho do Projeto' 
                  : 'Cadastro de Projeto'
              }
            </h1>
            <p className="text-primary-700 text-lg">
              {isEditingSubmittedProject
                ? 'Edite seu projeto. Salvar voltará o status para "Submetido" para nova avaliação.'
                : isDraftMode 
                  ? 'Continue editando seu projeto salvo como rascunho'
                  : 'Registre seu projeto para buscar investimento de impacto'
              }
            </p>
          </div>

          {renderStepIndicator}
          
          {/* Validation Summary */}
          {Object.keys(errors).length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center mb-2">
                <span className="text-red-600 mr-2">!</span>
                <h4 className="text-red-800 font-medium">
                  Atenção: Existem campos que precisam ser corrigidos
                </h4>
              </div>
              <p className="text-red-700 text-sm">
                Verifique os campos destacados em vermelho antes de continuar.
              </p>
            </div>
          )}

          {renderCurrentStep}

          {/* Auto-save indicator (only for drafts) */}
          {isDraftMode && !isEditingSubmittedProject && (isAutoSaving || lastSaved) && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center text-sm text-green-700">
                {isAutoSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600 mr-2"></div>
                    Salvando automaticamente...
                  </>
                ) : lastSaved ? (
                  <>
                    Salvo automaticamente às {lastSaved.toLocaleTimeString('pt-BR')}
                  </>
                ) : null}
              </div>
            </div>
          )}

          {/* Draft mode indicator */}
          {isDraftMode && !isEditingSubmittedProject && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center text-sm text-blue-700">
                <span className="mr-2">•</span>
                Você está editando um rascunho. Suas alterações são salvas automaticamente.
              </div>
            </div>
          )}

          {/* Submitted project edit indicator */}
          {isEditingSubmittedProject && (
            <div className="mb-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-orange-800">
                  <svg className="w-5 h-5 text-orange-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <div className="font-medium">Editando projeto submetido/aprovado</div>
                    <div className="text-orange-700">
                      Salvar voltará o projeto para "Submetido". Sem salvamento automático.
                      {hasUnsavedChanges && <span className="font-medium"> • Alterações não salvas!</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-primary-100">
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={currentStep === 1 ? 'invisible' : ''}
              >
                Anterior
              </Button>

              {/* Manual Save Draft Button (only for drafts) */}
              {isDraftMode && !isEditingSubmittedProject && (
                <Button
                  variant="secondary"
                  onClick={handleSaveDraft}
                  disabled={isSavingDraft}
                  className="flex items-center space-x-2"
                >
                  {isSavingDraft ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                      <span>Salvando...</span>
                    </>
                  ) : (
                    <>
                      <span>{messages.projectRegistration.buttons.saveDraft}</span>
                    </>
                  )}
                </Button>
              )}
            </div>

            <div className="flex items-center space-x-3">
              {/* Submitted project editing buttons */}
              {isEditingSubmittedProject && (
                <>
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      const canLeave = await discardChanges();
                      if (canLeave) navigate(`/projects/${originalProject?.id}`);
                    }}
                    className="flex items-center space-x-2"
                  >
                    <span>Descartar Alterações</span>
                  </Button>
                  
                  <Button
                    variant="warning"
                    onClick={handleSaveSubmittedProject}
                    disabled={isSavingSubmittedProject || !hasUnsavedChanges}
                    className="flex items-center space-x-2"
                  >
                    {isSavingSubmittedProject ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Salvando...</span>
                      </>
                    ) : (
                      <>
                        <span>Salvar (volta para análise)</span>
                      </>
                    )}
                  </Button>
                </>
              )}

              {/* Regular project registration buttons */}
              {!isEditingSubmittedProject && (
                <>
                  {/* Submit Draft Button (only show if in draft mode and on last step) */}
                  {isDraftMode && currentStep === totalSteps && (
                    <Button
                      onClick={handleSubmitDraft}
                      disabled={isSubmitting}
                      className="min-w-[140px] bg-green-600 hover:bg-green-700"
                    >
                      {isSubmitting ? 'Submetendo...' : 'Submeter Projeto'}
                    </Button>
                  )}

                  {/* Regular Submit/Next Button */}
                  {currentStep === totalSteps ? (
                    !isDraftMode && (
                      <Button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="min-w-[140px]"
                      >
                        {isSubmitting ? 'Cadastrando...' : 'Cadastrar Projeto'}
                      </Button>
                    )
                  ) : (
                    <Button onClick={handleNext}>
                      Próximo
                    </Button>
                  )}
                </>
              )}
              
              {/* Help text for submitted projects */}
              {isEditingSubmittedProject && (
                <div className="text-sm text-orange-700 flex items-center ml-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Use os botões "Salvar" ou "Descartar Alterações" acima
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProjectRegistration; 