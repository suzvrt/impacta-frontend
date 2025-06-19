import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { designSystem } from '../styles/components';
import { projectApi } from '../services/projectApi';
import { useDrafts, useAutoSaveDraft } from '../hooks/useDrafts';
import { messages } from '../i18n/messages';
import {
  BasicInfoStep,
  ObjectivesStep,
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
  
  // Form state
  const [formData, setFormData] = useState<ProjectFormData>({
    project_name: '',
    executive_summary: '',
    general_objective: '',
    specific_objectives: [''],
    primary_impact_area: '',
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
  const totalSteps = 8;

  // Performance optimization: Convert formData to API format for auto-save
  const apiFormData = useMemo(() => ({
    ...formData,
    estimated_beneficiaries: formData.estimated_beneficiaries === '' ? undefined : formData.estimated_beneficiaries,
    total_amount_requested: formData.total_amount_requested === '' ? undefined : formData.total_amount_requested,
    other_funding_amount: formData.other_funding_amount === '' ? undefined : formData.other_funding_amount,
    duration_months: formData.duration_months === '' ? undefined : formData.duration_months,
  }), [formData]);

  // Auto-save draft functionality
  const { isAutoSaving, lastSaved } = useAutoSaveDraft(
    apiFormData,
    currentDraftId,
    updateDraft,
    createDraft
  );

  // Memoized callbacks for performance
  const loadDraftData = useCallback(async (draftId: number) => {
    try {
      const draft = await projectApi.getById(draftId);
      if (draft.status === 'draft') {
        setCurrentDraftId(draftId);
        setIsDraftMode(true);
        
        // Convert draft data to form format
        setFormData({
          project_name: draft.name || '',
          executive_summary: draft.executiveSummary || '',
          general_objective: draft.generalObjective || '',
          specific_objectives: draft.specificObjectives.length > 0 ? draft.specificObjectives : [''],
          primary_impact_area: draft.primaryImpactArea || '',
          project_city: draft.projectCity || '',
          project_state: draft.projectState || '',
          project_country: draft.projectCountry || 'Brasil',
          full_description: draft.description || '',
          target_audience_profile: draft.targetAudienceProfile || '',
          estimated_beneficiaries: draft.estimatedBeneficiaries || '',
          methodology: draft.methodology || '',
          start_date: draft.startDate ? new Date(draft.startDate).toISOString().split('T')[0] : '',
          end_date: draft.endDate ? new Date(draft.endDate).toISOString().split('T')[0] : '',
          duration_months: draft.durationMonths || '',
          timeline_description: '',
          success_indicators: draft.successIndicators.length > 0 ? draft.successIndicators : [''],
          total_amount_requested: draft.totalAmountRequested || '',
          has_other_funding_sources: draft.hasOtherFundingSources || false,
          other_funding_description: draft.otherFundingDescription || '',
          other_funding_amount: draft.otherFundingAmount || '',
          preferred_disbursement_method: draft.preferredDisbursementMethod || 'by_phases',
          disbursement_notes: draft.disbursementNotes || '',
          milestones: draft.milestones?.map((m: any) => ({
            milestone_name: m.milestoneName,
            milestone_description: m.milestoneDescription || '',
            planned_date: new Date(m.plannedDate).toISOString().split('T')[0],
            deliverables: m.deliverables || [],
            notes: m.notes || ''
          })) || [],
          documents: draft.documents?.map((d: any) => ({
            document_name: d.documentName,
            document_type: d.documentType,
            description: d.description || '',
            is_public: d.isPublic,
            version: d.version
          })) || [],
          project_images: [], // Images will be loaded separately after project creation
          promotional_video_url: draft.promotionalVideoUrl || '',
          promotional_video_platform: draft.promotionalVideoPlatform || '',
          promotional_video_embed_id: draft.promotionalVideoEmbedId || '',
          promotional_video_description: draft.promotionalVideoDescription || ''
        });
      }
    } catch (error) {
      console.error('Error loading draft:', error);
      alert('Erro ao carregar rascunho');
    }
  }, []);

  // Load draft data when component mounts
  useEffect(() => {
    // Check if we're in edit mode via URL parameter (/projects/:id/edit)
    if (id) {
      const parsedId = parseInt(id);
      if (!isNaN(parsedId) && parsedId > 0) {
        loadDraftData(parsedId);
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
          loadDraftData(parsedDraftId);
        } else {
          console.error('Invalid draft ID in URL parameter:', draftId);
          alert('ID de rascunho inválido');
          navigate('/projects/new');
        }
      }
    }
  }, [id, searchParams, loadDraftData, navigate]);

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

  const addDocument = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, {
        document_name: '',
        document_type: '',
        description: '',
        is_public: false,
        version: '1.0'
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
    }
    
    if (!formData.executive_summary.trim()) {
      stepErrors.executive_summary = messages.projectRegistration.errors.executiveSummaryRequired;
    } else if (formData.executive_summary.length > 500) {
              stepErrors.executive_summary = messages.projectRegistration.errors.executiveSummaryTooLong;
    }
    
    if (!formData.primary_impact_area) {
      stepErrors.primary_impact_area = messages.projectRegistration.errors.impactAreaRequired;
    }
    
    if (!formData.project_city.trim()) {
      stepErrors.project_city = messages.projectRegistration.errors.cityRequired;
    }
    
    if (!formData.project_state) {
      stepErrors.project_state = messages.projectRegistration.errors.stateRequired;
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.project_name, formData.executive_summary, formData.primary_impact_area, formData.project_city, formData.project_state]);

  const validateStep2 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.general_objective.trim()) {
      stepErrors.general_objective = messages.projectRegistration.errors.generalObjectiveRequired;
    }
    
    if (formData.specific_objectives.every(obj => !obj.trim())) {
      stepErrors.specific_objectives = messages.projectRegistration.errors.specificObjectivesRequired;
    }
    
    if (!formData.full_description.trim()) {
      stepErrors.full_description = messages.projectRegistration.errors.fullDescriptionRequired;
    }
    
    if (!formData.methodology.trim()) {
      stepErrors.methodology = messages.projectRegistration.errors.methodologyRequired;
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.general_objective, formData.specific_objectives, formData.full_description, formData.methodology]);

  const validateStep3 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.target_audience_profile.trim()) {
      stepErrors.target_audience_profile = messages.projectRegistration.errors.targetAudienceRequired;
    }
    
    if (!formData.estimated_beneficiaries) {
      stepErrors.estimated_beneficiaries = messages.projectRegistration.errors.beneficiariesRequired;
    }
    
    if (!formData.start_date) {
      stepErrors.start_date = messages.projectRegistration.errors.startDateRequired;
    }
    
    if (!formData.end_date) {
      stepErrors.end_date = messages.projectRegistration.errors.endDateRequired;
    }
    
    if (formData.start_date && formData.end_date && new Date(formData.end_date) <= new Date(formData.start_date)) {
              stepErrors.end_date = messages.projectRegistration.errors.endDateInvalid;
    }
    
    if (formData.success_indicators.every(indicator => !indicator.trim())) {
      stepErrors.success_indicators = messages.projectRegistration.errors.successIndicatorsRequired;
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.target_audience_profile, formData.estimated_beneficiaries, formData.start_date, formData.end_date, formData.success_indicators]);

  const validateStep4 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    if (!formData.total_amount_requested) {
      stepErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountRequired;
    } else if (Number(formData.total_amount_requested) <= 0) {
              stepErrors.total_amount_requested = messages.projectRegistration.errors.totalAmountInvalid;
    }
    
    if (!formData.preferred_disbursement_method) {
      stepErrors.preferred_disbursement_method = messages.projectRegistration.errors.disbursementMethodRequired;
    }
    
    if (formData.has_other_funding_sources && !formData.other_funding_description.trim()) {
              stepErrors.other_funding_description = messages.projectRegistration.errors.otherFundingDescriptionRequired;
    }

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.total_amount_requested, formData.preferred_disbursement_method, formData.has_other_funding_sources, formData.other_funding_description]);

  const validateStep5 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Milestone validation is optional, so just return true for now
    // You can add specific milestone validation here if needed

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.milestones]);

  const validateStep6 = useMemo(() => (): boolean => {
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

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.documents]);

  const validateStep7 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Image validation is optional, so just return true for now
    // Images are validated in the ImageUploadStep component

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.project_images]);

  const validateStep8 = useMemo(() => (): boolean => {
    const stepErrors: Record<string, string> = {};
    
    // Video validation is optional, so just return true for now
    // Video URL validation happens in the VideoStep component

    setErrors(prev => ({ ...prev, ...stepErrors }));
    return Object.keys(stepErrors).length === 0;
  }, [formData.promotional_video_url]);

  const validateAllSteps = useCallback((): boolean => {
    return validateStep1() && validateStep2() && validateStep3() && validateStep4() && validateStep5() && validateStep6() && validateStep7() && validateStep8();
  }, [validateStep1, validateStep2, validateStep3, validateStep4, validateStep5, validateStep6, validateStep7, validateStep8]);

  const getFieldsForStep = useCallback((step: number): string[] => {
    switch (step) {
      case 1: return ['project_name', 'executive_summary', 'primary_impact_area', 'project_city', 'project_state'];
      case 2: return ['general_objective', 'specific_objectives', 'full_description', 'methodology'];
      case 3: return ['target_audience_profile', 'estimated_beneficiaries', 'start_date', 'end_date', 'success_indicators'];
      case 4: return ['total_amount_requested', 'preferred_disbursement_method'];
      case 5: return ['milestones'];
      case 6: return ['documents'];
      case 7: return ['project_images'];
      case 8: return ['promotional_video_url'];
      default: return [];
    }
  }, []);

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

  const handleSubmitDraft = useCallback(async () => {
    if (!currentDraftId) return;
    
    if (!validateAllSteps()) {
      alert(messages.projectRegistration.validation.correctErrors);
      return;
    }
    
    setIsSubmitting(true);
    try {
      await submitDraft(currentDraftId);
      alert(messages.projectRegistration.success.projectSubmitted);
      navigate('/my-projects');
    } catch (error: any) {
      console.error('Error submitting draft:', error);
      
      // Show more specific error message
      let errorMessage = messages.common.error;
      if (error.response && error.response.data) {
        if (error.response.data.message) {
          if (Array.isArray(error.response.data.message)) {
            errorMessage = `Erro de validação: ${error.response.data.message.join(', ')}`;
          } else {
            errorMessage = `Erro: ${error.response.data.message}`;
          }
        }
      }
      
      alert(errorMessage);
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

      console.log('🚀 Sending project data:', submitData);
      const createdProject = await projectApi.create(submitData);
      
      // Upload images if any
      if (formData.project_images && formData.project_images.length > 0) {
        try {
          console.log('📸 Uploading project images...');
          const imageFiles = formData.project_images.map(img => img.file);
          const imageData = formData.project_images.map(img => ({
            altText: img.altText,
            isPrimary: img.isPrimary,
          }));
          
          const uploadedImages = await projectApi.images.upload(createdProject.id, imageFiles, imageData);
          console.log('✅ Images uploaded successfully:', uploadedImages);
        } catch (imageError) {
          console.error('Error uploading images:', imageError);
          // Don't fail the whole submission if image upload fails
          alert('Projeto criado com sucesso, mas houve um erro ao enviar algumas imagens. Você pode adicioná-las posteriormente.');
        }
      }

      // Upload documents if any
      if (formData.documents && formData.documents.length > 0) {
        try {
          console.log('📄 Uploading project documents...');
          const documentsWithFiles = formData.documents.filter(doc => doc.file);
          
          for (const document of documentsWithFiles) {
            if (document.file) {
              const documentData = {
                document_name: document.document_name,
                document_type: document.document_type,
                description: document.description,
                is_public: document.is_public,
                version: document.version,
              };
              
              await projectApi.documents.upload(createdProject.id, document.file, documentData);
            }
          }
          
          console.log('✅ Documents uploaded successfully');
        } catch (documentError) {
          console.error('Error uploading documents:', documentError);
          // Don't fail the whole submission if document upload fails
          alert('Projeto criado com sucesso, mas houve um erro ao enviar alguns documentos. Você pode adicioná-los posteriormente.');
        }
      }
      
      alert(messages.projectRegistration.success.projectRegistered);
      navigate('/my-projects');
    } catch (error: any) {
      console.error('Error submitting project:', error);
      
      // Show more specific error message
      let errorMessage = messages.common.error;
      if (error.response && error.response.data) {
        if (error.response.data.message) {
          if (Array.isArray(error.response.data.message)) {
            errorMessage = `Erro de validação: ${error.response.data.message.join(', ')}`;
          } else {
            errorMessage = `Erro: ${error.response.data.message}`;
          }
        }
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [validateAllSteps, formData, navigate]);

  const handleGoBack = () => {
    navigate(-1);
  };

  // Step indicator - memoized for performance
  const renderStepIndicator = useMemo(() => {
    const getStepStatus = (stepNumber: number) => {
      if (stepNumber < currentStep) return 'completed';
      if (stepNumber === currentStep) return 'current';
      return 'upcoming';
    };

    const steps = [
      'Informações Básicas',
      'Objetivos',
      'Público-Alvo',
      'Orçamento',
      'Marcos',
      'Documentos',
      'Imagens',
      'Vídeo Promocional'
    ];

    return (
      <div className="mb-8">
        {/* Current Step Label */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-primary-900">
            {steps[currentStep - 1]}
          </h3>
          <p className="text-sm text-primary-600 mt-1">
            Passo {currentStep} de {totalSteps}
          </p>
        </div>
        
        {/* Step Indicators */}
        <div className="flex items-center justify-center">
          {steps.map((_, index) => {
            const stepNumber = index + 1;
            const status = getStepStatus(stepNumber);
            
            return (
              <div key={stepNumber} className="flex items-center">
                <div className={`
                  flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium text-sm
                  ${status === 'completed' ? 'bg-primary-600 border-primary-600 text-white' : ''}
                  ${status === 'current' ? 'bg-white border-primary-600 text-primary-600' : ''}
                  ${status === 'upcoming' ? 'bg-gray-100 border-gray-300 text-gray-500' : ''}
                `}>
                  {status === 'completed' ? '✓' : stepNumber}
                </div>
                {stepNumber !== totalSteps && (
                  <div className={`w-12 h-0.5 mx-2 ${
                    status === 'completed' ? 'bg-primary-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }, [currentStep, totalSteps]);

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
          <TargetAudienceStep
            {...commonProps}
            onIndicatorChange={handleIndicatorChange}
            onAddIndicator={addIndicator}
            onRemoveIndicator={removeIndicator}
            onDateChange={handleDateChange}
          />
        );
      case 4:
        return <BudgetStep {...commonProps} />;
      case 5:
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
      case 6:
        return (
          <DocumentStep
            {...commonProps}
            onDocumentChange={handleDocumentChange}
            onAddDocument={addDocument}
            onRemoveDocument={removeDocument}
          />
        );
      case 7:
        return (
          <ImageUploadStep
            {...commonProps}
          />
        );
      case 8:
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
              {isDraftMode ? 'Editar Rascunho do Projeto' : 'Cadastro de Projeto'}
            </h1>
            <p className="text-primary-700 text-lg">
              {isDraftMode 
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
                <span className="text-red-600 mr-2">⚠️</span>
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

          {/* Auto-save indicator */}
          {(isAutoSaving || lastSaved) && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center text-sm text-green-700">
                {isAutoSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600 mr-2"></div>
                    Salvando automaticamente...
                  </>
                ) : lastSaved ? (
                  <>
                    <span className="mr-2">✅</span>
                    Salvo automaticamente às {lastSaved.toLocaleTimeString('pt-BR')}
                  </>
                ) : null}
              </div>
            </div>
          )}

          {/* Draft mode indicator */}
          {isDraftMode && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center text-sm text-blue-700">
                <span className="mr-2">📝</span>
                Você está editando um rascunho. Suas alterações são salvas automaticamente.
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

              {/* Manual Save Draft Button */}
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
                    <span>💾</span>
                    <span>{messages.projectRegistration.buttons.saveDraft}</span>
                  </>
                )}
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              {/* Submit Draft Button (only show if in draft mode and on last step) */}
              {isDraftMode && currentStep === totalSteps && (
                <Button
                  onClick={handleSubmitDraft}
                  disabled={isSubmitting}
                  className="min-w-[140px] bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? 'Submetendo...' : '📤 Submeter Projeto'}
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
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProjectRegistration; 