import { isEqual } from 'lodash';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// Import the existing types from the current project registration
export interface MilestoneFormData {
    milestone_name: string;
    milestone_description?: string;
    planned_date?: string;
    deliverables: string[];
    notes?: string;
}

export interface DocumentFormData {
    document_name: string;
    document_type: string;
    description?: string;
    is_public: boolean;
    version: string;
    file?: File;
    hasFile?: boolean;
    documentId?: number;
}

export interface ProjectImageData {
    id?: string;
    file?: File;
    url?: string;
    altText: string;
    isPrimary: boolean;
    hasFile?: boolean;
    imageId?: number;
}

export interface ProjectFormData {
    // Basic Info (Step 1)
    project_name: string;
    executive_summary: string;
    primary_impact_area: string;
    project_city: string;
    project_state: string;
    project_country?: string;
    project_region?: string;

    // Objectives (Step 2)
    general_objective: string;
    specific_objectives: string[];
    full_description: string;
    methodology: string;

    // SDGs (Step 3)
    sdgs: string[];

    // Target Audience (Step 4)
    target_audience_profile: string;
    estimated_beneficiaries: number;
    start_date: string;
    end_date: string;
    duration_months?: number;
    timeline_description: string;
    success_indicators: string[];

    // Budget (Step 5)
    total_amount_requested: number;
    has_other_funding_sources: boolean;
    other_funding_description: string;
    other_funding_amount?: number;
    preferred_disbursement_method: string;
    disbursement_notes: string;

    // Milestones (Step 6)
    milestones: MilestoneFormData[];

    // Documents (Step 7)
    documents: DocumentFormData[];

    // Images (Step 8)
    project_images: ProjectImageData[];

    // Video (Step 9)
    promotional_video_url: string;
    promotional_video_platform: string;
    promotional_video_embed_id: string;
    promotional_video_description: string;

    // Admin company selection (Step 0 - only for admins)
    company_id?: number;
}

export interface ProjectFormState {
    // Form data
    formData: ProjectFormData;

    // Form state
    currentStep: number;
    totalSteps: number;
    errors: Record<string, string>;
    touched: Record<string, boolean>;
    touchedSteps: Record<number, boolean>;

    // Mode and status
    isDraftMode: boolean;
    isEditingSubmittedProject: boolean;
    currentDraftId: number | null;
    originalProject: any | null;

    // Loading states
    isSubmitting: boolean;
    isSaving: boolean;
    isAutoSaving: boolean;

    // Actions
    setFormData: (data: Partial<ProjectFormData>) => void;
    updateFormField: (field: keyof ProjectFormData, value: any) => void;
    setCurrentStep: (step: number) => void;
    setErrors: (errors: Record<string, string>) => void;
    setTouched: (field: string, touched: boolean) => void;
    setTouchedStep: (step: number, touched: boolean) => void;
    setIsDraftMode: (isDraftMode: boolean) => void;
    setIsEditingSubmittedProject: (isEditing: boolean) => void;
    setCurrentDraftId: (id: number | null) => void;
    setOriginalProject: (project: any) => void;
    setIsSubmitting: (isSubmitting: boolean) => void;
    setIsSaving: (isSaving: boolean) => void;
    setIsAutoSaving: (isAutoSaving: boolean) => void;
    resetForm: () => void;

    // Array manipulation helpers
    addObjective: () => void;
    updateObjective: (index: number, value: string) => void;
    removeObjective: (index: number) => void;

    addIndicator: () => void;
    updateIndicator: (index: number, value: string) => void;
    removeIndicator: (index: number) => void;

    addMilestone: () => void;
    updateMilestone: (index: number, field: keyof MilestoneFormData, value: any) => void;
    removeMilestone: (index: number) => void;

    addDocument: () => void;
    updateDocument: (index: number, field: keyof DocumentFormData, value: any) => void;
    removeDocument: (index: number) => void;

    addImage: () => void;
    updateImage: (index: number, field: keyof ProjectImageData, value: any) => void;
    removeImage: (index: number) => void;

    // Validation helpers
    validateStep: (step: number) => boolean;
    markFieldAsTouched: (field: string) => void;
    clearErrors: () => void;
}

// Initial form data
const initialFormData: ProjectFormData = {
    project_name: '',
    executive_summary: '',
    primary_impact_area: '',
    project_city: '',
    project_state: '',
    project_country: 'Brasil',
    project_region: '',
    general_objective: '',
    specific_objectives: [''],
    full_description: '',
    methodology: '',
    sdgs: [],
    target_audience_profile: '',
    estimated_beneficiaries: 0,
    start_date: '',
    end_date: '',
    duration_months: undefined,
    timeline_description: '',
    success_indicators: [''],
    total_amount_requested: 0,
    has_other_funding_sources: false,
    other_funding_description: '',
    other_funding_amount: undefined,
    preferred_disbursement_method: 'by_phases',
    disbursement_notes: '',
    milestones: [],
    documents: [],
    project_images: [],
    promotional_video_url: '',
    promotional_video_platform: '',
    promotional_video_embed_id: '',
    promotional_video_description: '',

    // Admin company selection
    company_id: undefined
};

export const useProjectFormStore = create<ProjectFormState>()(
    devtools(
        persist(
            (set) => ({
                // Initial state
                formData: initialFormData,
                currentStep: 1,
                totalSteps: 9,
                errors: {},
                touched: {},
                touchedSteps: {},
                isDraftMode: false,
                isEditingSubmittedProject: false,
                currentDraftId: null,
                originalProject: null,
                isSubmitting: false,
                isSaving: false,
                isAutoSaving: false,

                // Form data actions
                setFormData: (data) => set((state) => {
                    if (isEqual(state.formData, { ...state.formData, ...data })) return state;
                    return { formData: { ...state.formData, ...data } };
                }),

                updateFormField: (field, value) => set((state) => ({
                    formData: { ...state.formData, [field]: value }
                })),

                // Navigation actions
                setCurrentStep: (step) => set({ currentStep: step }),

                // Error handling
                setErrors: (errors) => set({ errors }),

                setTouched: (field, touched) => set((state) => ({
                    touched: { ...state.touched, [field]: touched }
                })),

                setTouchedStep: (step, touched) => set((state) => ({
                    touchedSteps: { ...state.touchedSteps, [step]: touched }
                })),

                // Mode actions
                setIsDraftMode: (isDraftMode) => set({ isDraftMode }),
                setIsEditingSubmittedProject: (isEditing) => set({ isEditingSubmittedProject: isEditing }),
                setCurrentDraftId: (id) => set({ currentDraftId: id }),
                setOriginalProject: (project) => set({ originalProject: project }),

                // Loading states
                setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
                setIsSaving: (isSaving) => set({ isSaving }),
                setIsAutoSaving: (isAutoSaving) => set({ isAutoSaving }),

                // Reset form
                resetForm: () => set({
                    formData: initialFormData,
                    currentStep: 1, // Will be adjusted by ProjectRegistration component based on user role
                    errors: {},
                    touched: {},
                    touchedSteps: {},
                    isDraftMode: false,
                    isEditingSubmittedProject: false,
                    currentDraftId: null,
                    originalProject: null,
                    isSubmitting: false,
                    isSaving: false,
                    isAutoSaving: false,
                }),

                // Array manipulation helpers
                addObjective: () => set((state) => ({
                    formData: {
                        ...state.formData,
                        specific_objectives: [...state.formData.specific_objectives, '']
                    }
                })),

                updateObjective: (index, value) => set((state) => ({
                    formData: {
                        ...state.formData,
                        specific_objectives: state.formData.specific_objectives.map((obj, i) =>
                            i === index ? value : obj
                        )
                    }
                })),

                removeObjective: (index: number) => set((state) => ({
                    formData: {
                        ...state.formData,
                        specific_objectives: state.formData.specific_objectives.filter((_: string, i: number) => i !== index)
                    }
                })),

                addIndicator: () => set((state) => ({
                    formData: {
                        ...state.formData,
                        success_indicators: [...state.formData.success_indicators, '']
                    }
                })),

                updateIndicator: (index, value) => set((state) => ({
                    formData: {
                        ...state.formData,
                        success_indicators: state.formData.success_indicators.map((indicator, i) =>
                            i === index ? value : indicator
                        )
                    }
                })),

                removeIndicator: (index: number) => set((state) => ({
                    formData: {
                        ...state.formData,
                        success_indicators: state.formData.success_indicators.filter((_: string, i: number) => i !== index)
                    }
                })),

                addMilestone: () => set((state) => ({
                    formData: {
                        ...state.formData,
                        milestones: [...state.formData.milestones, {
                            milestone_name: '',
                            milestone_description: '',
                            planned_date: '',
                            deliverables: [],
                            notes: ''
                        }]
                    }
                })),

                updateMilestone: (index, field, value) => set((state) => ({
                    formData: {
                        ...state.formData,
                        milestones: state.formData.milestones.map((milestone, i) =>
                            i === index ? { ...milestone, [field]: value } : milestone
                        )
                    }
                })),

                removeMilestone: (index: number) => set((state) => ({
                    formData: {
                        ...state.formData,
                        milestones: state.formData.milestones.filter((_: MilestoneFormData, i: number) => i !== index)
                    }
                })),

                addDocument: () => set((state) => ({
                    formData: {
                        ...state.formData,
                        documents: [...state.formData.documents, {
                            document_name: '',
                            document_type: '',
                            description: '',
                            is_public: false,
                            version: '1.0'
                        }]
                    }
                })),

                updateDocument: (index, field, value) => set((state) => ({
                    formData: {
                        ...state.formData,
                        documents: state.formData.documents.map((doc, i) =>
                            i === index ? { ...doc, [field]: value } : doc
                        )
                    }
                })),

                removeDocument: (index: number) => set((state) => ({
                    formData: {
                        ...state.formData,
                        documents: state.formData.documents.filter((_: DocumentFormData, i: number) => i !== index)
                    }
                })),

                addImage: () => set((state) => ({
                    formData: {
                        ...state.formData,
                        project_images: [...state.formData.project_images, {
                            id: `img_${Date.now()}`,
                            file: undefined,
                            url: '',
                            altText: '',
                            isPrimary: state.formData.project_images.length === 0,
                            hasFile: false,
                            imageId: undefined
                        }]
                    }
                })),

                updateImage: (index: number, field: keyof ProjectImageData, value: any) => set((state) => ({
                    formData: {
                        ...state.formData,
                        project_images: state.formData.project_images.map((img, i) =>
                            i === index ? { ...img, [field]: value } : img
                        )
                    }
                })),

                removeImage: (index: number) => set((state) => {
                    const updatedImages = state.formData.project_images.filter((_, imgIndex) => imgIndex !== index);
                    
                    // If we're removing the primary image and there are other images, make the first one primary
                    if (state.formData.project_images[index].isPrimary && updatedImages.length > 0) {
                        updatedImages[0].isPrimary = true;
                    }
                    
                    return {
                        formData: {
                            ...state.formData,
                            project_images: updatedImages
                        }
                    };
                }),

                // Validation helpers (will be implemented with Zod schemas)
                validateStep: (_step) => {
                    // This will be implemented with Zod validation
                    return true;
                },

                markFieldAsTouched: (field) => set((state) => ({
                    touched: { ...state.touched, [field]: true }
                })),

                clearErrors: () => set({ errors: {} })
            }),
            {
                name: 'project-form-store',
                partialize: (state) => ({
                    formData: state.formData,
                    currentStep: state.currentStep,
                    isDraftMode: state.isDraftMode,
                    currentDraftId: state.currentDraftId,
                }),
            }
        )
    )
); 