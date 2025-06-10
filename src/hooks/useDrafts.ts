import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { projectApi, CreateProjectData, ProjectResponse } from '../services/projectApi';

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
      console.error('Error fetching drafts:', err);
      setError('Failed to load drafts');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createDraft = useCallback(async (data: Partial<CreateProjectData>): Promise<ProjectResponse | null> => {
    try {
      setError(null);
      const newDraft = await projectApi.drafts.create(data);
      setDrafts(prev => [newDraft, ...prev]);
      return newDraft;
    } catch (err) {
      console.error('Error creating draft:', err);
      setError('Failed to create draft');
      return null;
    }
  }, []);

  const updateDraft = useCallback(async (id: number, data: Partial<CreateProjectData>): Promise<ProjectResponse | null> => {
    try {
      setError(null);
      const updatedDraft = await projectApi.drafts.update(id, data);
      setDrafts(prev => prev.map(draft => draft.id === id ? updatedDraft : draft));
      return updatedDraft;
    } catch (err) {
      console.error('Error updating draft:', err);
      setError('Failed to update draft');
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
      console.error('Error deleting draft:', err);
      setError('Failed to delete draft');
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
      console.error('Error submitting draft:', err);
      setError('Failed to submit draft');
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
  const previousFormDataRef = useRef<string>('');

  // Memoize serialized form data to prevent unnecessary effect triggers
  const serializedFormData = useMemo(() => JSON.stringify(formData), [formData]);
  
  // Memoize meaningful data check to optimize performance
  const hasData = useMemo(() => {
    return Boolean(
      formData.project_name || 
      formData.executive_summary || 
      formData.general_objective ||
      formData.full_description
    );
  }, [formData.project_name, formData.executive_summary, formData.general_objective, formData.full_description]);

  useEffect(() => {
    // Don't auto-save if there's no meaningful data or data hasn't changed
    if (!hasData || serializedFormData === previousFormDataRef.current) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsAutoSaving(true);
        
        if (draftId) {
          // Update existing draft
          await updateDraft(draftId, formData);
        } else {
          // Create new draft
          await createDraft(formData);
          // Note: The parent component should handle setting the new draft ID
        }
        
        // Update reference to prevent unnecessary saves
        previousFormDataRef.current = serializedFormData;
        setLastSaved(new Date());
      } catch (error) {
        console.error('Auto-save failed:', error);
      } finally {
        setIsAutoSaving(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [serializedFormData, hasData, draftId, updateDraft, createDraft, delay]);

  return {
    isAutoSaving,
    lastSaved,
  };
}; 