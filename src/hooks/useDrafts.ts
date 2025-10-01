import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { projectApi, CreateProjectData, ProjectResponse } from '../services/projectApi';

// Helper function to upload files directly for draft projects
const uploadFilesForDraft = async (draft: ProjectResponse, formData: Partial<CreateProjectData>) => {
  try {
    // Get existing documents for this draft to avoid duplicates
    const existingDocuments = await projectApi.documents.getAll(draft.id);
    const existingDocumentNames = new Set(existingDocuments.map(doc => doc.documentName));
    
    // Upload document files directly (only new ones)
    if (formData.documents && formData.documents.length > 0) {
      const documentsWithFiles = formData.documents.filter(doc => 
        doc.file && 
        doc.document_name && 
        doc.document_type &&
        !doc.documentId && // Skip documents that already have an ID (already uploaded)
        !existingDocumentNames.has(doc.document_name) // Skip already uploaded documents
      );
      
      if (documentsWithFiles.length > 0) {
        console.log(`📄 Found ${documentsWithFiles.length} new documents to upload`);
        
        // Use a Set to track uploads in this session to prevent duplicates
        const uploadedInThisSession = new Set<string>();
        
        for (const docFormData of documentsWithFiles) {
          const documentKey = `${docFormData.document_name}-${docFormData.document_type}`;
          
          if (uploadedInThisSession.has(documentKey)) {
            console.log(`📄 Skipping duplicate upload: ${docFormData.document_name}`);
            continue;
          }
          
          try {
            console.log(`📤 Uploading new document: ${docFormData.document_name}`);
            await projectApi.documents.upload(draft.id, docFormData.file!, {
              document_name: docFormData.document_name,
              document_type: docFormData.document_type,
              description: docFormData.description,
              is_public: docFormData.is_public,
              version: docFormData.version,
            });
            uploadedInThisSession.add(documentKey);
            console.log(`✅ Uploaded document: ${docFormData.document_name}`);
          } catch (error) {
            console.error(`❌ Error uploading document ${docFormData.document_name}:`, error);
          }
        }
      } else {
        console.log(`📄 No new documents to upload (${formData.documents.length} total, ${existingDocuments.length} already exist)`);
      }
    } else {
      console.log(`📄 No documents to upload`);
    }

    // Upload image files directly (only new ones)
    if (formData.project_images && formData.project_images.length > 0) {
      const existingImages = await projectApi.images.getAll(draft.id);
      const existingImageNames = new Set(existingImages.map(img => img.originalFilename));
      
      const imagesWithFiles = formData.project_images.filter(img => 
        img.file && 
        !img.imageId && // Skip images that already have an ID (already uploaded)
        !existingImageNames.has(img.file.name)
      );
      
      if (imagesWithFiles.length > 0) {
        console.log(`🖼️ Found ${imagesWithFiles.length} new images to upload`);
        
        // Use a Set to track uploads in this session to prevent duplicates
        const uploadedInThisSession = new Set<string>();
        
        for (const imgFormData of imagesWithFiles) {
          const imageKey = imgFormData.file!.name;
          
          if (uploadedInThisSession.has(imageKey)) {
            console.log(`🖼️ Skipping duplicate upload: ${imageKey}`);
            continue;
          }
          
          try {
            await projectApi.images.upload(draft.id, [imgFormData.file!], [{
              altText: imgFormData.altText,
              isPrimary: imgFormData.isPrimary,
              displayOrder: imgFormData.displayOrder,
            }]);
            uploadedInThisSession.add(imageKey);
            console.log(`✅ Uploaded image: ${imgFormData.file!.name}`);
          } catch (error) {
            console.error(`❌ Error uploading image:`, error);
          }
        }
      } else {
        console.log(`🖼️ No new images to upload (${formData.project_images.length} total, ${existingImages.length} already exist)`);
      }
    }
  } catch (error) {
    console.error('Error uploading files for draft:', error);
    // Don't throw error here to avoid breaking the draft save process
  }
};

export interface DraftHookResult {
  drafts: ProjectResponse[];
  isLoading: boolean;
  error: string | null;
  createDraft: (data: Partial<CreateProjectData>) => Promise<ProjectResponse | null>;
  updateDraft: (id: number, data: Partial<CreateProjectData>) => Promise<ProjectResponse | null>;
  deleteDraft: (id: number) => Promise<boolean>;
  submitDraft: (id: number) => Promise<ProjectResponse | null>;
  refreshDrafts: () => Promise<void>;
}

export interface SubmittedProjectEditHookResult {
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  saveProject: (id: number, data: Partial<CreateProjectData>) => Promise<ProjectResponse | null>;
  discardChanges: () => Promise<boolean>;
}

export const useDrafts = (): DraftHookResult => {
  const [drafts, setDrafts] = useState<ProjectResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshDrafts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const userDrafts = await projectApi.drafts.getAll();
      setDrafts(userDrafts);
    } catch (err) {
      console.error('Erro ao carregar rascunhos:', err);
      setError('Falha ao carregar rascunhos');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createDraft = useCallback(async (data: Partial<CreateProjectData>): Promise<ProjectResponse | null> => {
    try {
      setError(null);
      const newDraft = await projectApi.drafts.create(data);
      
      // Upload files directly for the draft
      await uploadFilesForDraft(newDraft, data);
      
      setDrafts(prev => [newDraft, ...prev]);
      return newDraft;
    } catch (err) {
      console.error('Erro ao criar rascunho:', err);
      setError('Falha ao criar rascunho');
      return null;
    }
  }, []);

  const updateDraft = useCallback(async (id: number, data: Partial<CreateProjectData>): Promise<ProjectResponse | null> => {
    try {
      setError(null);
      const updatedDraft = await projectApi.drafts.update(id, data);
      
      // Upload files directly for the draft (only new files)
      await uploadFilesForDraft(updatedDraft, data);
      
      setDrafts(prev => prev.map(draft => draft.id === id ? updatedDraft : draft));
      return updatedDraft;
    } catch (err) {
      console.error('Erro ao atualizar rascunho:', err);
      setError('Falha ao atualizar rascunho');
      return null;
    }
  }, []);

  const deleteDraft = useCallback(async (id: number): Promise<boolean> => {
    try {
      setError(null);
      await projectApi.drafts.delete(id);
      setDrafts(prev => prev.filter(draft => draft.id !== id));
      return true;
    } catch (err) {
      console.error('Erro ao deletar rascunho:', err);
      setError('Falha ao deletar rascunho');
      return false;
    }
  }, []);

  const submitDraft = useCallback(async (id: number): Promise<ProjectResponse | null> => {
    try {
      setError(null);
      const submittedProject = await projectApi.drafts.submit(id);
      setDrafts(prev => prev.filter(draft => draft.id !== id));
      return submittedProject;
    } catch (err) {
      console.error('Erro ao submeter rascunho:', err);
      setError('Falha ao submeter rascunho');
      return null;
    }
  }, []);

  useEffect(() => {
    refreshDrafts();
  }, [refreshDrafts]);

  return {
    drafts,
    isLoading,
    error,
    createDraft,
    updateDraft,
    deleteDraft,
    submitDraft,
    refreshDrafts,
  };
};

// Hook for auto-saving drafts with performance optimizations
export const useAutoSaveDraft = (
  formData: Partial<CreateProjectData>,
  draftId: number | null,
  updateDraft: (id: number, data: Partial<CreateProjectData>) => Promise<ProjectResponse | null>,
  createDraft: (data: Partial<CreateProjectData>) => Promise<ProjectResponse | null>,
  delay: number = 3000 // Auto-save delay in milliseconds
) => {
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [createdDraftId, setCreatedDraftId] = useState<number | null>(null);
  const previousFormDataRef = useRef<string>('');

  // Memoize serialized form data to prevent unnecessary effect triggers
  const serializedFormData = useMemo(() => JSON.stringify(formData), [formData]);
  
  // Memoize meaningful data check to optimize performance
  const hasData = useMemo(() => {
    return Boolean(
      formData.project_name || 
      formData.executive_summary || 
      formData.general_objective ||
      formData.full_description ||
      formData.company_id // Include company_id for admin users
    );
  }, [formData.project_name, formData.executive_summary, formData.general_objective, formData.full_description, formData.company_id]);

  // Validate if form has minimum required data to create a draft
  const hasMinimumRequiredData = useMemo(() => {
    // For admin users, company_id is required
    if (formData.company_id) {
      return Boolean(formData.project_name?.trim() || formData.executive_summary?.trim());
    }
    // For regular users, just need basic project info
    return Boolean(formData.project_name?.trim() || formData.executive_summary?.trim());
  }, [formData.company_id, formData.project_name, formData.executive_summary]);

  useEffect(() => {
    // Don't auto-save if there's no meaningful data, data hasn't changed, or minimum required data is missing
    if (!hasData || !hasMinimumRequiredData || serializedFormData === previousFormDataRef.current) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsAutoSaving(true);
        
        // Clean and sanitize form data before saving
        const cleanedFormData = {
          ...formData,
          // Sanitize string fields - convert empty strings to undefined for backend
          project_name: formData.project_name?.trim() || undefined,
          executive_summary: formData.executive_summary?.trim() || undefined,
          general_objective: formData.general_objective?.trim() || undefined,
          full_description: formData.full_description?.trim() || undefined,
          target_audience_profile: formData.target_audience_profile?.trim() || undefined,
          methodology: formData.methodology?.trim() || undefined,
          project_city: formData.project_city?.trim() || undefined,
          project_state: formData.project_state?.trim() || undefined,
          project_country: formData.project_country?.trim() || undefined,
          timeline_description: formData.timeline_description?.trim() || undefined,
          other_funding_description: formData.other_funding_description?.trim() || undefined,
          disbursement_notes: formData.disbursement_notes?.trim() || undefined,
          promotional_video_url: formData.promotional_video_url?.trim() || undefined,
          promotional_video_description: formData.promotional_video_description?.trim() || undefined,
          
          // Sanitize primary_impact_area - convert empty string to undefined
          primary_impact_area: formData.primary_impact_area?.trim() || undefined,
          
          // Sanitize numeric fields - convert strings to numbers or undefined
          estimated_beneficiaries: formData.estimated_beneficiaries ? 
            (typeof formData.estimated_beneficiaries === 'string' ? 
              parseInt(formData.estimated_beneficiaries) || undefined : 
              formData.estimated_beneficiaries) : undefined,
          duration_months: formData.duration_months ? 
            (typeof formData.duration_months === 'string' ? 
              parseInt(formData.duration_months) || undefined : 
              formData.duration_months) : undefined,
          total_amount_requested: formData.total_amount_requested ? 
            (typeof formData.total_amount_requested === 'string' ? 
              parseFloat(formData.total_amount_requested) || undefined : 
              formData.total_amount_requested) : undefined,
          other_funding_amount: formData.other_funding_amount ? 
            (typeof formData.other_funding_amount === 'string' ? 
              parseFloat(formData.other_funding_amount) || undefined : 
              formData.other_funding_amount) : undefined,
          
          // Sanitize date fields - convert empty strings to undefined
          start_date: formData.start_date?.trim() || undefined,
          end_date: formData.end_date?.trim() || undefined,
          
          // Sanitize disbursement method - convert empty string to undefined
          preferred_disbursement_method: formData.preferred_disbursement_method?.trim() || undefined,
          
          // Sanitize video platform - convert empty string to undefined
          promotional_video_platform: formData.promotional_video_platform?.trim() || undefined,
          promotional_video_embed_id: formData.promotional_video_embed_id?.trim() || undefined,
          
          // Filter out empty entries from arrays
          specific_objectives: formData.specific_objectives?.filter(obj => obj?.trim()).map(obj => obj.trim()) || [],
          success_indicators: formData.success_indicators?.filter(ind => ind?.trim()).map(ind => ind.trim()) || [],
          sdgs: formData.sdgs?.filter(sdg => sdg?.trim()) || [],
          
          // Only include documents that are complete (have file + required fields) or already uploaded
          documents: formData.documents?.filter(doc => {
            // Include if already uploaded (has documentId)
            if (doc.documentId) return true;
            
            // Include if has file AND required fields are filled
            if (doc.file && doc.document_name?.trim() && doc.document_type?.trim()) {
              return true;
            }
            
            // Exclude incomplete documents to prevent empty records
            return false;
          }) || [],
          
          // Only include images that have files or are already uploaded
          project_images: formData.project_images?.filter(img => 
            img.file || img.imageId || (img.url && !img.hasFile)
          ) || [],
          
          // Clean milestones - only include those with meaningful data and required fields
          milestones: formData.milestones?.filter(milestone => 
            milestone.milestone_name?.trim() && milestone.planned_date?.trim()
          ).map(milestone => ({
            milestone_name: milestone.milestone_name.trim(),
            milestone_description: milestone.milestone_description?.trim() || undefined,
            planned_date: milestone.planned_date.trim(),
            notes: milestone.notes?.trim() || undefined,
            deliverables: milestone.deliverables?.filter(d => d?.trim()).map(d => d.trim()) || []
          })) || []
        };
        
        if (draftId) {
          // Update existing draft
          await updateDraft(draftId, cleanedFormData);
        } else {
          // Create new draft
          const newDraft = await createDraft(cleanedFormData);
          if (newDraft) {
            setCreatedDraftId(newDraft.id);
          }
        }
        
        // Update reference to prevent unnecessary saves
        previousFormDataRef.current = serializedFormData;
        setLastSaved(new Date());
      } catch (error) {
        console.error('Falha ao salvar rascunho:', error);
        // Don't show error to user for auto-save failures to avoid interrupting their workflow
      } finally {
        setIsAutoSaving(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [serializedFormData, hasData, draftId, updateDraft, createDraft, delay]);

  // Function to reset the createdDraftId after it's been consumed
  const resetCreatedDraftId = useCallback(() => {
    setCreatedDraftId(null);
  }, []);

  return {
    isAutoSaving,
    lastSaved,
    createdDraftId,
    resetCreatedDraftId,
  };
};

// Hook for editing submitted/approved projects (no auto-save, manual save with confirmation)
export const useSubmittedProjectEdit = (
  originalProject: ProjectResponse | null,
  formData: Partial<CreateProjectData>
): SubmittedProjectEditHookResult => {
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [originalFormData, setOriginalFormData] = useState<string>('');

  // Track changes by comparing current form data with original
  useEffect(() => {
    if (originalProject) {
      const originalData = JSON.stringify({
        project_name: originalProject.name || '',
        executive_summary: originalProject.executiveSummary || '',
        general_objective: originalProject.generalObjective || '',
        specific_objectives: originalProject.specificObjectives || [],
        primary_impact_area: originalProject.primaryImpactArea || '',
        sdgs: originalProject.sdgs || [],
        project_city: originalProject.projectCity || '',
        project_state: originalProject.projectState || '',
        project_country: originalProject.projectCountry || '',
        full_description: originalProject.description || '',
        target_audience_profile: originalProject.targetAudienceProfile || '',
        estimated_beneficiaries: originalProject.estimatedBeneficiaries ? String(originalProject.estimatedBeneficiaries) : '',
        methodology: originalProject.methodology || '',
        start_date: originalProject.startDate || '',
        end_date: originalProject.endDate || '',
        duration_months: originalProject.durationMonths ? String(originalProject.durationMonths) : '',
        timeline_description: (originalProject as any).timelineDescription || '',
        success_indicators: originalProject.successIndicators || [],
        total_amount_requested: originalProject.totalAmountRequested ? String(originalProject.totalAmountRequested) : '',
        has_other_funding_sources: originalProject.hasOtherFundingSources || false,
        other_funding_description: originalProject.otherFundingDescription || '',
        other_funding_amount: originalProject.otherFundingAmount ? String(originalProject.otherFundingAmount) : '',
        preferred_disbursement_method: originalProject.preferredDisbursementMethod || '',
        disbursement_notes: originalProject.disbursementNotes || '',
        promotional_video_url: originalProject.promotionalVideoUrl || '',
        promotional_video_platform: originalProject.promotionalVideoPlatform || '',
        promotional_video_embed_id: originalProject.promotionalVideoEmbedId || '',
        promotional_video_description: originalProject.promotionalVideoDescription || '',
      });
      setOriginalFormData(originalData);
    }
  }, [originalProject]);

  // Check for unsaved changes
  useEffect(() => {
    if (originalFormData) {
      const currentData = JSON.stringify({
        project_name: formData.project_name || '',
        executive_summary: formData.executive_summary || '',
        general_objective: formData.general_objective || '',
        specific_objectives: formData.specific_objectives || [],
        primary_impact_area: formData.primary_impact_area || '',
        sdgs: formData.sdgs || [],
        project_city: formData.project_city || '',
        project_state: formData.project_state || '',
        project_country: formData.project_country || '',
        full_description: formData.full_description || '',
        target_audience_profile: formData.target_audience_profile || '',
        estimated_beneficiaries: formData.estimated_beneficiaries || '',
        methodology: formData.methodology || '',
        start_date: formData.start_date || '',
        end_date: formData.end_date || '',
        duration_months: formData.duration_months || '',
        timeline_description: formData.timeline_description || '',
        success_indicators: formData.success_indicators || [],
        total_amount_requested: formData.total_amount_requested || '',
        has_other_funding_sources: formData.has_other_funding_sources || false,
        other_funding_description: formData.other_funding_description || '',
        other_funding_amount: formData.other_funding_amount || '',
        preferred_disbursement_method: formData.preferred_disbursement_method || '',
        disbursement_notes: formData.disbursement_notes || '',
        promotional_video_url: formData.promotional_video_url || '',
        promotional_video_platform: formData.promotional_video_platform || '',
        promotional_video_embed_id: formData.promotional_video_embed_id || '',
        promotional_video_description: formData.promotional_video_description || '',
      });
      
      setHasUnsavedChanges(currentData !== originalFormData);
    }
  }, [formData, originalFormData]);

  const saveProject = useCallback(async (_id: number, _data: Partial<CreateProjectData>): Promise<ProjectResponse | null> => {
    try {
      setIsSaving(true);
      
      // Confirm with user that project will be reverted to submitted status
      const confirmSave = window.confirm(
        'ATENÇÃO: Ao salvar este projeto, ele voltará para o status "Submetido" e precisará passar por nova avaliação. Deseja continuar?'
      );
      
      if (!confirmSave) {
        return null;
      }

      // Deprecated: centralized in management panel. Redirect callers to use new endpoints.
      throw new Error('A edição de projetos submetidos foi centralizada no Painel de Acompanhamento. Use o botão "Editar Dados Gerais" na aba Visão Geral.');
    } catch (err) {
      console.error('Erro ao salvar projeto:', err);
      throw err;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const discardChanges = useCallback(async (): Promise<boolean> => {
    if (!hasUnsavedChanges) {
      return true;
    }

    const confirmDiscard = window.confirm(
      'Você tem alterações não salvas. Deseja realmente descartar estas alterações e sair?'
    );
    
    if (confirmDiscard) {
      setHasUnsavedChanges(false);
      return true;
    }
    
    return false;
  }, [hasUnsavedChanges]);

  return {
    isSaving,
    hasUnsavedChanges,
    saveProject,
    discardChanges,
  };
}; 