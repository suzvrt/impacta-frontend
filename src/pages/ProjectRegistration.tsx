import React, { useEffect, useCallback, useMemo, Suspense } from 'react';
import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { lazy } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useToastContext } from '../components/ui';
import { designSystem } from '../styles/components';
import { projectApi } from '../services/projectApi';
import { useDrafts, useAutoSaveDraft, useSubmittedProjectEdit } from '../hooks/useDrafts';
import { messages } from '../i18n/messages';
import { useProjectFormStore } from '../stores/project-form-store';
import { validateAllSteps } from '../lib/validators/project-schema';
import { AlertModal, useAlertModal } from '../components/modals';
import { useStepValidation } from '../hooks/useStepValidation';
import { tokenManager } from '../services/authApi';

// Lazy load step components with code-splitting
const Step0_CompanySelection = lazy(() => import('../components/project-form/Step0_CompanySelection'));
const Step1_BasicInfo = lazy(() => import('../components/project-form/Step1_BasicInfo'));
const Step2_Objectives = lazy(() => import('../components/project-form/Step2_Objectives'));
const Step3_SDGSelection = lazy(() => import('../components/project-form/Step3_SDGSelection'));
const Step4_TargetAudience = lazy(() => import('../components/project-form/Step4_TargetAudience'));
const Step5_Budget = lazy(() => import('../components/project-form/Step5_Budget'));
const Step6_Milestones = lazy(() => import('../components/project-form/Step6_Milestones'));
const Step7_Documents = lazy(() => import('../components/project-form/Step7_Documents'));
const Step8_Images = lazy(() => import('../components/project-form/Step8_Images'));
const Step9_Video = lazy(() => import('../components/project-form/Step9_Video'));

// Loading component for Suspense
const StepLoader = () => (
  <div className="flex justify-center items-center py-12">
    <div className={`${designSystem.loading.spinner} w-8 h-8`} />
    <span className="ml-3 text-gray-600">Carregando...</span>
  </div>
);

const ProjectRegistration = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { id } = useParams<{ id: string }>();
  
  // Toast notifications
  const toast = useToastContext();
  
  // Alert modal
  const { modalProps, showError, showWarning } = useAlertModal();
  
  // State to track if step initialization has been done
  const [stepInitialized, setStepInitialized] = React.useState(false);

  // Check if user is admin
  const isAdmin = React.useMemo(() => {
    const user = tokenManager.getUserData();
    const adminStatus = user?.role === 'admin' || user?.role === 'super_admin';
    console.log('ProjectRegistration: isAdmin check:', { user, adminStatus });
    return adminStatus;
  }, []);
  
  // Step validation
  const { getStepStatus, getStepErrors, allRequiredStepsValid } = useStepValidation();
  
  // Zustand store
  const { 
    formData, 
    setFormData, 
    currentStep, 
    setCurrentStep, 
    totalSteps: baseTotalSteps,
    isDraftMode, 
    setIsDraftMode,
    isEditingSubmittedProject, 
    setIsEditingSubmittedProject,
    currentDraftId, 
    setCurrentDraftId,
    originalProject, 
    setOriginalProject,
    isSubmitting, 
    setIsSubmitting,
    isSaving, 
    setIsSaving,
    isAutoSaving, 
    setIsAutoSaving,
    setTouchedStep,
    resetForm
  } = useProjectFormStore();

  // Adjust total steps based on user role
  const totalSteps = isAdmin ? baseTotalSteps + 1 : baseTotalSteps; // Admin: 10 steps (0-9), Regular: 9 steps (1-9)
  console.log('ProjectRegistration: totalSteps calculation:', { isAdmin, baseTotalSteps, totalSteps });
  
  // Draft functionality
  const { createDraft, updateDraft, submitDraft } = useDrafts();

  // Redirect flag to avoid multiple navigations
  const [redirectedToManagement, setRedirectedToManagement] = React.useState(false);
  
  // Convert formData to API format for auto-save
  const apiFormData = useMemo(() => {
    // Helper function to validate and clean dates
    const validateDate = (dateStr: string): string => {
      if (!dateStr || dateStr.trim() === '') return '';
      const date = new Date(dateStr);
      return isNaN(date.getTime()) ? '' : dateStr;
    };

    return {
      ...formData,
      estimated_beneficiaries: formData.estimated_beneficiaries === 0 ? undefined : formData.estimated_beneficiaries,
      total_amount_requested: formData.total_amount_requested === 0 ? undefined : formData.total_amount_requested,
      other_funding_amount: formData.other_funding_amount === undefined ? undefined : formData.other_funding_amount,
      duration_months: formData.duration_months === undefined ? undefined : formData.duration_months,
      start_date: validateDate(formData.start_date),
      end_date: validateDate(formData.end_date),
      promotional_video_url: formData.promotional_video_url?.trim() || undefined,
      promotional_video_platform: formData.promotional_video_platform?.trim() || undefined,
      promotional_video_embed_id: formData.promotional_video_embed_id?.trim() || undefined,
      promotional_video_description: formData.promotional_video_description?.trim() || undefined,
      project_region: formData.project_region?.trim() || undefined,
      milestones: formData.milestones.map(milestone => ({
        ...milestone,
        planned_date: milestone.planned_date ? validateDate(milestone.planned_date) : ''
      }))
    };
  }, [formData]);

  // Auto-save draft functionality (disabled for admin users and submitted projects)
  const { isAutoSaving: autoSavingStatus, lastSaved, createdDraftId, resetCreatedDraftId } = useAutoSaveDraft(
    (isAdmin || isEditingSubmittedProject) ? {} : apiFormData,
    (isAdmin || !isDraftMode || isEditingSubmittedProject) ? null : currentDraftId,
    updateDraft,
    createDraft,
    3000
  );

  // Submitted project edit functionality (manual save only)
  const { isSaving: isSavingSubmittedProject, hasUnsavedChanges, saveProject, discardChanges } = useSubmittedProjectEdit(
    originalProject,
    apiFormData
  );

  // For submitted/approved projects, redirect to management panel (single source of truth)
  useEffect(() => {
    if (isEditingSubmittedProject && id && !redirectedToManagement) {
      setRedirectedToManagement(true);
      navigate(`/projects/${id}/management`, { replace: true });
    }
  }, [isEditingSubmittedProject, id, navigate, redirectedToManagement]);

  // Update store with auto-save status
  useEffect(() => {
    setIsAutoSaving(autoSavingStatus);
  }, [autoSavingStatus, setIsAutoSaving]);

  // Update currentDraftId when a new draft is created by auto-save
  useEffect(() => {
    if (createdDraftId && createdDraftId !== currentDraftId && !isEditingSubmittedProject) {
      setCurrentDraftId(createdDraftId);
      setIsDraftMode(true);
      console.log(`Auto-saved: Created new draft with ID ${createdDraftId}`);
      resetCreatedDraftId();
    }
  }, [createdDraftId, currentDraftId, resetCreatedDraftId, isEditingSubmittedProject, setCurrentDraftId, setIsDraftMode]);

  // Initialize step based on user role - only once on mount
  useEffect(() => {
    if (!id && !isEditingSubmittedProject && !isDraftMode && !stepInitialized) {
      // Only set initial step if we're starting fresh and not in draft mode and haven't initialized yet
      const targetStep = isAdmin ? 0 : 1;
      console.log('ProjectRegistration: Step initialization:', { 
        id, 
        isEditingSubmittedProject, 
        isDraftMode, 
        isAdmin, 
        currentStep, 
        targetStep,
        stepInitialized
      });
      // Only set if we're at step 1 (default) and need to go to 0 for admin
      if (currentStep === 1 && isAdmin) {
        console.log('ProjectRegistration: Setting step to:', targetStep);
        setCurrentStep(targetStep);
      }
      
      // Mark as initialized to prevent further runs
      setStepInitialized(true);
    }
  }, [id, isAdmin, isEditingSubmittedProject, isDraftMode, stepInitialized, currentStep, setCurrentStep]);

  // Load project data when component mounts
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
          showError('Não é possível editar', 'Este projeto não pode ser editado no status atual.');
          navigate(`/projects/${projectId}`);
          return;
        }
      }
        
      // Convert project data to form format and update store
      setFormData({
        project_name: project.name || '',
        executive_summary: project.executiveSummary || '',
        general_objective: project.generalObjective || '',
        specific_objectives: project.specificObjectives.length > 0 ? project.specificObjectives : [''],
        primary_impact_area: project.primaryImpactArea || '',
        sdgs: project.sdgs || [],
        project_city: project.projectCity || '',
        project_state: project.projectState || '',
        project_country: project.projectCountry || 'Brasil',
        full_description: project.description || '',
        target_audience_profile: project.targetAudienceProfile || '',
        estimated_beneficiaries: project.estimatedBeneficiaries || 0,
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
        duration_months: project.durationMonths || undefined,
        timeline_description: (project as any).timelineDescription || '',
        success_indicators: project.successIndicators.length > 0 ? project.successIndicators : [''],
        total_amount_requested: project.totalAmountRequested || 0,
        has_other_funding_sources: project.hasOtherFundingSources || false,
        other_funding_description: project.otherFundingDescription || '',
        other_funding_amount: project.otherFundingAmount || undefined,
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
          file: undefined,
          hasFile: d.documentUrl && d.documentUrl !== '',
          documentId: d.id
        })) || [],
        project_images: project.images?.map((img: any) => ({
          id: img.id,
          file: undefined,
          url: img.url && img.url !== '' ? img.url : null,
          altText: img.altText || '',
          isPrimary: img.isPrimary || false,
          hasFile: img.url && img.url !== '',
          imageId: img.id
        })) || [],
        promotional_video_url: project.promotionalVideoUrl || '',
        promotional_video_platform: project.promotionalVideoPlatform || '',
        promotional_video_embed_id: project.promotionalVideoEmbedId || '',
        promotional_video_description: project.promotionalVideoDescription || ''
      });
    } catch (error) {
      console.error('Error loading project:', error);
      showError('Erro ao carregar', 'Erro ao carregar projeto. Tente novamente.');
    }
  }, [navigate, setFormData, setCurrentDraftId, setIsDraftMode, setIsEditingSubmittedProject, setOriginalProject]);

  // Load draft data when component mounts
  useEffect(() => {
    if (id) {
      const parsedId = parseInt(id);
      if (!isNaN(parsedId) && parsedId > 0) {
        loadProjectData(parsedId);
      } else {
        console.error('Invalid project ID in URL:', id);
        showError('ID Inválido', 'ID de projeto inválido na URL');
        navigate('/project-registration');
      }
    } else {
      const draftId = searchParams.get('draft');
      if (draftId) {
        const parsedDraftId = parseInt(draftId);
        if (!isNaN(parsedDraftId) && parsedDraftId > 0) {
          loadProjectData(parsedDraftId);
        } else {
          console.error('Invalid draft ID in URL parameter:', draftId);
          showError('ID Inválido', 'ID de rascunho inválido');
          navigate('/project-registration');
        }
      } else {
        // Starting fresh project registration - clear any persisted draft data
        const initialStep = isAdmin ? 0 : 1;
        resetForm(initialStep);
        console.log('Starting fresh project registration - cleared persisted data, initial step:', initialStep);
      }
    }
  }, [id, searchParams, loadProjectData, navigate, resetForm]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    console.log('ProjectRegistration: handleNext called, currentStep:', currentStep, 'totalSteps:', totalSteps);
    console.log('ProjectRegistration: isAdmin:', isAdmin);
    
    // For admin: last step is 9 (totalSteps - 1), for regular users: last step is 9 (totalSteps)
    const lastStep = isAdmin ? totalSteps - 1 : totalSteps;
    
    if (currentStep < lastStep) {
      console.log('ProjectRegistration: moving to step:', currentStep + 1);
      // Mark current step as touched before moving to next
      setTouchedStep(currentStep, true);
      setCurrentStep(currentStep + 1);
      console.log('ProjectRegistration: setCurrentStep called successfully');
    } else {
      console.log('ProjectRegistration: Already at last step, cannot advance');
    }
  }, [currentStep, totalSteps, setCurrentStep, setTouchedStep, isAdmin]);

  const handlePrevious = useCallback(() => {
    const minStep = isAdmin ? 0 : 1;
    if (currentStep > minStep) {
      // Mark current step as touched before moving to previous
      setTouchedStep(currentStep, true);
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep, setCurrentStep, setTouchedStep, isAdmin]);

  const handleStepClick = useCallback((stepNumber: number) => {
    setCurrentStep(stepNumber);
    // Mark the step as touched when user navigates to it
    setTouchedStep(stepNumber, true);
  }, [setCurrentStep, setTouchedStep]);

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

  // Manual save for submitted projects
  const handleSaveSubmittedProject = useCallback(async () => {
    if (!originalProject) return;
    
    try {
      setIsSaving(true);
      const saved = await saveProject(originalProject.id, apiFormData);
      if (saved) {
        toast.success(
          'Projeto Salvo com Sucesso!',
          'As alterações no projeto foram salvas e ele continua em análise pela equipe de moderação.',
          6000
        );
        navigate(`/projects/${saved.id}`);
      }
    } catch (error) {
      console.error('Error saving submitted project:', error);
      showError('Erro ao salvar', 'Erro ao salvar projeto. Tente novamente.');
    } finally {
      setIsSaving(false);
    }
  }, [originalProject, apiFormData, saveProject, navigate, setIsSaving, toast, showError]);

  // Submit handlers
  const handleSubmitDraft = useCallback(async () => {
    if (!currentDraftId) return;
    
    const validation = validateAllSteps(formData);
    if (!validation.success) {
      showWarning('Correções necessárias', messages.projectRegistration.validation.correctErrors);
      return;
    }
    
    setIsSubmitting(true);
    try {
      // Ensure CSRF token is available before submission
      const { csrfService } = await import('../services/csrf');
      await csrfService.ensureToken();
      
      await submitDraft(currentDraftId);
      
      toast.success(
        'Projeto Enviado com Sucesso!',
        'Seu projeto foi submetido e está agora em análise. Você receberá uma notificação quando a avaliação for concluída.',
        7000
      );
      
      // Navigate to dashboard or my-projects
      navigate('/beneficiary/dashboard');
    } catch (error: any) {
      console.error('Error submitting draft:', error);
      
      // Improved error handling with detailed messages
      let errorMessage = 'Erro desconhecido ao submeter rascunho';
      
      if (error.response?.status === 400) {
        const errorData = error.response.data;
        console.error('DRAFT BAD REQUEST ERROR DATA:', errorData);
        
        if (errorData?.message) {
          errorMessage = `❌ ERRO DE VALIDAÇÃO: ${errorData.message}`;
        } else if (errorData?.errors) {
          const fieldErrors = Object.entries(errorData.errors)
            .map(([field, messages]) => {
              const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
              const errorMsg = Array.isArray(messages) ? messages.join(', ') : messages;
              return `❌ ${fieldName}: ${errorMsg}`;
            })
            .join('\n');
          errorMessage = `DADOS INVÁLIDOS ENCONTRADOS:\n\n${fieldErrors}`;
        } else if (errorData?.detail) {
          errorMessage = `❌ ERRO: ${errorData.detail}`;
        } else if (typeof errorData === 'string') {
          // Check if it's an HTML error page
          if (errorData.includes('<!DOCTYPE html>') || errorData.includes('<html')) {
            errorMessage = `❌ ERRO DO SERVIDOR: O servidor retornou uma página de erro HTML.\n\nIsso indica que:\n• O endpoint pode estar incorreto\n• O servidor pode estar com problemas\n• A requisição não está sendo processada corretamente\n\nTente novamente em alguns minutos ou contate o suporte.`;
          } else {
            errorMessage = `❌ ERRO: ${errorData}`;
          }
        } else {
          errorMessage = `❌ ERRO 400 - DADOS INVÁLIDOS:\n${JSON.stringify(errorData, null, 2)}`;
        }
      } else if (error.response?.status === 422) {
        errorMessage = 'Dados do formulário não atendem aos requisitos de validação';
      } else if (error.response?.status === 500) {
        errorMessage = 'Erro interno do servidor. Tente novamente mais tarde.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      console.error('Detailed draft error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
      showError('Erro ao Submeter Rascunho', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [currentDraftId, formData, submitDraft, navigate, setIsSubmitting]);

  const handleSubmit = useCallback(async () => {
    // Check if all required steps are valid
    if (!allRequiredStepsValid) {
      const { touchedSteps } = useProjectFormStore.getState();
      const errorMessages: string[] = [];
      
      // Collect errors from all invalid steps that have been touched
      const startStep = isAdmin ? 0 : 1;
      const endStep = isAdmin ? 5 : 5; // Steps 0-5 for admin, 1-5 for regular users
      
      for (let step = startStep; step <= endStep; step++) {
        const stepErrors = getStepErrors(step);
        const isStepTouched = touchedSteps[step] || false;
        
        if (stepErrors.length > 0 && isStepTouched) {
          const stepNames = isAdmin 
            ? ['Vincular Empresa', 'Informações Básicas', 'Objetivos', 'ODS (SDGs)', 'Público-Alvo', 'Orçamento']
            : ['Informações Básicas', 'Objetivos', 'ODS (SDGs)', 'Público-Alvo', 'Orçamento'];
          const stepIndex = isAdmin ? step : step - 1;
          errorMessages.push(`${stepNames[stepIndex]}: ${stepErrors.join(', ')}`);
        }
      }
      
      // If there are errors in touched steps, show them
      if (errorMessages.length > 0) {
        showWarning(
          'Correções necessárias antes de finalizar', 
          `Por favor, corrija os seguintes erros nos passos obrigatórios:\n\n${errorMessages.join('\n')}`
        );
        return;
      }
      
      // If no errors but still not valid, it means some required steps haven't been visited
      showWarning(
        'Passos obrigatórios não preenchidos', 
        'Por favor, preencha todos os passos obrigatórios (1-5) antes de finalizar o projeto.'
      );
      return;
    }

    const validation = validateAllSteps(formData);
    if (!validation.success) {
      showWarning('Correções necessárias', messages.projectRegistration.validation.correctErrorsRegister);
      return;
    }

    // Additional validation for required fields
    if (!apiFormData.total_amount_requested || apiFormData.total_amount_requested <= 0) {
      showWarning('Valor inválido', 'O valor total solicitado deve ser maior que zero.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Ensure CSRF token is available before submission
      const { csrfService } = await import('../services/csrf');
      await csrfService.ensureToken();
      
      const submitData = {
        ...apiFormData,
        // Ensure required string fields are not empty
        project_name: apiFormData.project_name?.trim() || '',
        executive_summary: apiFormData.executive_summary?.trim() || '',
        general_objective: apiFormData.general_objective?.trim() || '',
        project_city: apiFormData.project_city?.trim() || '',
        project_state: apiFormData.project_state?.trim() || '',
        full_description: apiFormData.full_description?.trim() || '',
        target_audience_profile: apiFormData.target_audience_profile?.trim() || '',
        methodology: apiFormData.methodology?.trim() || '',
        // Numeric fields
        estimated_beneficiaries: apiFormData.estimated_beneficiaries ? Number(apiFormData.estimated_beneficiaries) : undefined,
        total_amount_requested: Number(apiFormData.total_amount_requested),
        other_funding_amount: apiFormData.other_funding_amount ? Number(apiFormData.other_funding_amount) : undefined,
        duration_months: apiFormData.duration_months ? Number(apiFormData.duration_months) : (() => {
          // Calculate duration automatically from start and end dates if not provided
          if (apiFormData.start_date && apiFormData.end_date) {
            const startDate = new Date(apiFormData.start_date);
            const endDate = new Date(apiFormData.end_date);
            if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
              const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
              return Math.ceil(diffDays / 30); // Convert days to months (rounded up)
            }
          }
          return undefined;
        })(),
        // Array fields - filter out empty strings
        specific_objectives: formData.specific_objectives.filter(obj => obj.trim()),
        success_indicators: formData.success_indicators.filter(ind => ind.trim()),
        // Optional fields - only include if they have values
        project_country: apiFormData.project_country?.trim() || 'Brasil',
        project_region: apiFormData.project_region?.trim() || undefined,
        timeline_description: apiFormData.timeline_description?.trim() || undefined,
        other_funding_description: apiFormData.other_funding_description?.trim() || undefined,
        disbursement_notes: apiFormData.disbursement_notes?.trim() || undefined,
        // Milestones and documents
        milestones: formData.milestones
          .filter(m => m.planned_date && m.planned_date.trim() !== '')
          .map(m => ({
            milestone_name: m.milestone_name,
            milestone_description: m.milestone_description || undefined,
            planned_date: m.planned_date!,
            deliverables: m.deliverables.filter(d => d.trim()),
            notes: m.notes || undefined
          })),
        documents: formData.documents.map(d => ({
          document_name: d.document_name,
          document_type: d.document_type,
          description: d.description || undefined,
          is_public: d.is_public,
          version: d.version
        }))
      };

      const createdProject = await projectApi.create(submitData);
      
      // Upload images if any
      if (formData.project_images && formData.project_images.length > 0) {
        try {
          const imagesWithFiles = formData.project_images.filter(img => img.file);
          const imageFiles = imagesWithFiles.map(img => img.file!);
          const imageData = imagesWithFiles.map(img => ({
            altText: img.altText,
            isPrimary: img.isPrimary,
          }));
          
          if (imageFiles.length > 0) {
            await projectApi.images.upload(createdProject.id, imageFiles, imageData);
          }
        } catch (imageError) {
          console.error('Error uploading images:', imageError);
          showWarning('Aviso sobre imagens', 'Projeto criado com sucesso, mas houve um erro ao enviar algumas imagens. Você pode adicioná-las posteriormente.');
        }
      }

      // Upload documents if any
      if (formData.documents && formData.documents.length > 0) {
        try {
          const documentsWithFiles = formData.documents.filter(doc => doc.file);
          
          for (const documentData of documentsWithFiles) {
            if (documentData.file) {
              await projectApi.documents.upload(createdProject.id, documentData.file, {
                document_name: documentData.document_name,
                document_type: documentData.document_type,
                description: documentData.description,
                is_public: documentData.is_public,
                version: documentData.version,
              });
            }
          }
        } catch (documentError) {
          console.error('Error uploading document files:', documentError);
          showWarning('Aviso sobre documentos', 'Projeto criado com sucesso, mas houve um erro ao enviar alguns documentos. Você pode adicioná-los posteriormente.');
        }
      }
      
      toast.success(
        'Projeto Enviado com Sucesso!',
        'Seu projeto foi submetido e está agora em análise pela equipe de moderação. Você receberá uma notificação quando a avaliação for concluída.',
        7000
      );
      
      // Navigate to dashboard
      navigate('/beneficiary/dashboard');
    } catch (error: any) {
      console.error('Error submitting project:', error);
      
      // Improved error handling with detailed messages
      let errorMessage = 'Erro desconhecido ao criar projeto';
      
      if (error.response?.status === 400) {
        // Bad Request - validation errors
        const errorData = error.response.data;
        console.error('BAD REQUEST ERROR DATA:', errorData);
        
        if (errorData?.message) {
          errorMessage = `❌ ERRO DE VALIDAÇÃO: ${errorData.message}`;
        } else if (errorData?.errors) {
          // Handle field-specific validation errors
          const fieldErrors = Object.entries(errorData.errors)
            .map(([field, messages]) => {
              const fieldName = field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
              const errorMsg = Array.isArray(messages) ? messages.join(', ') : messages;
              return `❌ ${fieldName}: ${errorMsg}`;
            })
            .join('\n');
          errorMessage = `DADOS INVÁLIDOS ENCONTRADOS:\n\n${fieldErrors}`;
        } else if (errorData?.detail) {
          errorMessage = `❌ ERRO: ${errorData.detail}`;
        } else if (typeof errorData === 'string') {
          // Check if it's an HTML error page
          if (errorData.includes('<!DOCTYPE html>') || errorData.includes('<html')) {
            errorMessage = `❌ ERRO DO SERVIDOR: O servidor retornou uma página de erro HTML.\n\nIsso indica que:\n• O endpoint pode estar incorreto\n• O servidor pode estar com problemas\n• A requisição não está sendo processada corretamente\n\nTente novamente em alguns minutos ou contate o suporte.`;
          } else {
            errorMessage = `❌ ERRO: ${errorData}`;
          }
        } else {
          errorMessage = `❌ ERRO 400 - DADOS INVÁLIDOS:\n${JSON.stringify(errorData, null, 2)}`;
        }
      } else if (error.response?.status === 422) {
        errorMessage = 'Dados do formulário não atendem aos requisitos de validação';
      } else if (error.response?.status === 500) {
        errorMessage = 'Erro interno do servidor. Tente novamente mais tarde.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      console.error('Detailed error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
        url: error.config?.url,
        method: error.config?.method,
        headers: error.config?.headers
      });
      
      showError('Erro ao Criar Projeto', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, apiFormData, navigate, setIsSubmitting, allRequiredStepsValid, getStepErrors]);

  // Step indicator component
  const renderStepIndicator = useMemo(() => {
    const steps = [
      ...(isAdmin ? ['Vincular Empresa'] : []),
      'Informações Básicas',
      'Objetivos',
      'ODS (SDGs)',
      'Público-Alvo',
      'Orçamento',
      'Marcos',
      'Documentos',
      'Imagens',
      'Vídeo Promocional'
    ];

    const progressPercentage = ((currentStep - (isAdmin ? 0 : 1)) / (totalSteps - 1)) * 100;

    return (
      <div className="mb-8">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-divino-500">
            {steps[isAdmin ? currentStep : currentStep - 1]}
          </h3>
          <p className="text-sm text-divino-500/60 mt-1">
            Passo {isAdmin ? currentStep + 1 : currentStep} de {totalSteps}
          </p>
        </div>

        <div className={`${designSystem.progressIndicators.multiStepContainer}`}>
          <div className={`${designSystem.progressIndicators.multiStepHeader}`}>
            <div className={`${designSystem.progressIndicators.multiStepTitle}`}>
              Progresso do Cadastro
            </div>
            <div className={`${designSystem.progressIndicators.multiStepProgress}`}>
              {Math.round(progressPercentage)}% completo
            </div>
          </div>
          
          <div className={`${designSystem.progressIndicators.multiStepBar}`}>
            <div 
              className={`${designSystem.progressIndicators.multiStepFill} ${designSystem.progressIndicators.animatedFill} ${designSystem.microInteractions.progressGlow}`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <div className="flex items-center justify-center min-w-fit px-2 py-2">
            {steps.map((stepName, index) => {
              const stepNumber = isAdmin ? index : index + 1;
              const stepValidationStatus = getStepStatus(stepNumber);
              const isCurrentStep = stepNumber === currentStep;
              const isPastStep = stepNumber < currentStep;
              
              // Determine visual status based on validation and position
              let visualStatus: 'completed' | 'current' | 'invalid' | 'upcoming' | 'neutral';
              
              if (isCurrentStep) {
                visualStatus = 'current';
              } else if (isPastStep) {
                if (stepValidationStatus === 'optional') {
                  // Step hasn't been touched yet - show as neutral
                  visualStatus = 'neutral';
                } else {
                  visualStatus = stepValidationStatus === 'valid' ? 'completed' : 'invalid';
                }
              } else {
                visualStatus = 'upcoming';
              }
              
              return (
                <div key={stepNumber} className="flex items-center flex-shrink-0">
                  <div 
                    className={`
                      flex items-center justify-center rounded-full border-2 font-medium cursor-pointer transition-all duration-200 
                      ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick}
                      ${designSystem.microInteractions.focusVisible} ${designSystem.touchOptimization.touchMinimum}
                      w-8 h-8 text-xs sm:w-10 sm:h-10 sm:text-sm
                      ${visualStatus === 'completed' ? `${designSystem.progressIndicators.stepCompleted} ${designSystem.microInteractions.buttonSuccess}` : ''}
                      ${visualStatus === 'current' ? `${designSystem.progressIndicators.stepCurrent} ${designSystem.microInteractions.buttonGlow}` : ''}
                      ${visualStatus === 'invalid' ? `${designSystem.progressIndicators.stepError} ${designSystem.microInteractions.buttonError}` : ''}
                      ${visualStatus === 'neutral' ? `${designSystem.progressIndicators.stepPending} ${designSystem.microInteractions.buttonHover}` : ''}
                      ${visualStatus === 'upcoming' ? `${designSystem.progressIndicators.stepPending} ${designSystem.microInteractions.buttonHover}` : ''}
                    `}
                    onClick={() => handleStepClick(stepNumber)}
                    title={`Ir para: ${stepName}${
                      stepValidationStatus === 'invalid' ? ' (erros encontrados)' : 
                      stepValidationStatus === 'optional' ? ' (não visitado ainda)' : 
                      stepValidationStatus === 'valid' ? ' (concluído)' : ''
                    }`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleStepClick(stepNumber);
                      }
                    }}
                  >
                    {visualStatus === 'completed' ? (
                      <span className={`${designSystem.microInteractions.iconScale}`}>✓</span>
                    ) : visualStatus === 'invalid' ? (
                      <span className={`${designSystem.microInteractions.iconScale}`}>!</span>
                    ) : visualStatus === 'neutral' ? (
                      <span className={`${designSystem.microInteractions.iconScale}`}>○</span>
                    ) : (
                      stepNumber
                    )}
                  </div>
                  {stepNumber !== (isAdmin ? totalSteps - 1 : totalSteps) && (
                    <div className={`
                      h-0.5 mx-1 sm:mx-2 transition-all duration-300 w-3 sm:w-6
                      ${visualStatus === 'completed' ? `${designSystem.progressIndicators.stepConnectorCompleted} ${designSystem.microInteractions.progressGlow}` : ''}
                      ${visualStatus === 'invalid' ? `${designSystem.progressIndicators.stepConnectorError}` : ''}
                      ${visualStatus === 'current' ? `${designSystem.progressIndicators.stepConnectorCurrent}` : ''}
                      ${visualStatus === 'neutral' ? designSystem.progressIndicators.stepConnectorPending : ''}
                      ${visualStatus === 'upcoming' ? designSystem.progressIndicators.stepConnectorPending : ''}
                    `} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="text-center mt-4">
          <p className={`text-xs text-gray-500 ${designSystem.microInteractions.textHighlight} transition-all duration-200`}>
            Clique em qualquer passo para navegar diretamente
          </p>
          <div className="mt-2 text-xs text-gray-400">
            <span className="inline-flex items-center mr-4">
              <span className="w-3 h-3 rounded-full bg-green-500 mr-1"></span> Concluído
            </span>
            <span className="inline-flex items-center mr-4">
              <span className="w-3 h-3 rounded-full bg-red-500 mr-1"></span> Com erros
            </span>
            <span className="inline-flex items-center mr-4">
              <span className="w-3 h-3 rounded-full bg-gray-300 mr-1"></span> Não visitado
            </span>
            <span className="inline-flex items-center">
              <span className="w-3 h-3 rounded-full bg-blue-500 mr-1"></span> Atual
            </span>
          </div>
          {!allRequiredStepsValid && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-red-800 font-medium">Passos com erros encontrados</p>
                  <p className="text-sm text-red-700 mt-1">
                    Alguns passos obrigatórios precisam ser corrigidos antes de finalizar o projeto. 
                    Clique nos passos com "!" para ver e corrigir os erros.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Auto-save status indicator */}
        {!isEditingSubmittedProject && (
          <div className="flex items-center justify-center mt-4 space-x-2">
            {isAutoSaving && (
              <div className="flex items-center space-x-2">
                <div className={`${designSystem.loading.spinner} w-4 h-4 ${designSystem.microInteractions.iconSpin}`} />
                <span className={`text-xs text-gray-500 ${designSystem.microInteractions.textFade}`}>
                  Salvando automaticamente...
                </span>
              </div>
            )}
            {lastSaved && !isAutoSaving && (
              <div className={`flex items-center space-x-1 ${designSystem.microInteractions.stateSuccess}`}>
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-xs text-green-600">
                  Salvo automaticamente às {lastSaved.toLocaleTimeString()}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Submitted project edit status */}
        {isEditingSubmittedProject && (
          <div className="flex items-center justify-center mt-4 space-x-4">
            {hasUnsavedChanges && (
              <div className={`flex items-center space-x-1 ${designSystem.microInteractions.stateWarning}`}>
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="text-xs text-amber-600">
                  Alterações não salvas
                </span>
              </div>
            )}
            {isSavingSubmittedProject && (
              <div className="flex items-center space-x-2">
                <div className={`${designSystem.loading.spinner} w-4 h-4 ${designSystem.microInteractions.iconSpin}`} />
                <span className={`text-xs text-gray-500 ${designSystem.microInteractions.textFade}`}>
                  Salvando...
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }, [currentStep, totalSteps, handleStepClick, isAutoSaving, lastSaved, isEditingSubmittedProject, hasUnsavedChanges, isSavingSubmittedProject, getStepStatus, allRequiredStepsValid]);

  // Render current step component with code-splitting
  const renderCurrentStep = useMemo(() => {
    const stepProps = {
      onNext: handleNext,
      onBack: handlePrevious
    };

    const stepComponents = {
      0: isAdmin ? <Step0_CompanySelection {...stepProps} /> : null,
      1: <Step1_BasicInfo {...stepProps} />,
      2: <Step2_Objectives {...stepProps} />,
      3: <Step3_SDGSelection {...stepProps} />,
      4: <Step4_TargetAudience {...stepProps} />,
      5: <Step5_Budget {...stepProps} />,
      6: <Step6_Milestones {...stepProps} />,
      7: <Step7_Documents {...stepProps} />,
      8: <Step8_Images {...stepProps} />,
      9: <Step9_Video {...stepProps} />
    };

    return (
      <Suspense fallback={<StepLoader />}>
        {stepComponents[currentStep as keyof typeof stepComponents]}
      </Suspense>
    );
  }, [currentStep, handleNext, handlePrevious, isAdmin]);

  return (
    <div className="pt-6 sm:pt-10 pb-12">
      <div className="w-full sm:max-w-4xl sm:mx-auto px-4">
        <Card className="p-4 sm:p-8 rounded-none sm:rounded-xl border-x-0 sm:border">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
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
          
          {/* Status indicators */}
          {isDraftMode && !isEditingSubmittedProject && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center text-sm text-blue-700">
                <span className="mr-2">•</span>
                Você está editando um rascunho. Suas alterações são salvas automaticamente.
              </div>
            </div>
          )}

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

          {renderCurrentStep}

          {/* Action buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-primary-100">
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
                    disabled={isSaving || !hasUnsavedChanges}
                    className="flex items-center space-x-2"
                  >
                    {isSaving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Salvando...</span>
                      </>
                    ) : (
                      <>
                        <span>Salvar</span>
                      </>
                    )}
                  </Button>
                </>
              )}

              {/* Regular project registration buttons */}
              {!isEditingSubmittedProject && (
                <>
                  {/* Submit Draft Button (only show if in draft mode and on last step) */}
                  {isDraftMode && currentStep === (isAdmin ? totalSteps - 1 : totalSteps) && (
                    <Button
                      onClick={handleSubmitDraft}
                      disabled={isSubmitting}
                      className="min-w-[140px] bg-green-600 hover:bg-green-700"
                    >
                      {isSubmitting ? 'Submetendo...' : 'Submeter Projeto'}
                    </Button>
                  )}

                  {/* Regular Submit Button */}
                  {currentStep === (isAdmin ? totalSteps - 1 : totalSteps) && !isDraftMode && (
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="min-w-[140px]"
                    >
                      {isSubmitting ? 'Cadastrando...' : 'Cadastrar Projeto'}
                    </Button>
                  )}
                </>
              )}
            </div>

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
        </Card>
      </div>
      
      {/* Alert Modal */}
      <AlertModal {...modalProps} />
    </div>
  );
};

export default ProjectRegistration; 