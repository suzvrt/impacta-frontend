import { useCallback, useEffect, useMemo, useState } from 'react';
import { useProjectFormStore } from '../stores/project-form-store';
import { tokenManager } from '../services/authApi';

export interface UseProjectWizardStepsOptions {
  isEditingSubmittedProject: boolean;
  isDraftMode: boolean;
  id: string | undefined;
}

export interface UseProjectWizardStepsResult {
  /** Total number of steps (10 for admin with company selection, 9 for regular users) */
  totalSteps: number;
  /** Whether user is admin (sees step 0 company selection) */
  isAdmin: boolean;
  /** Go to next step */
  handleNext: () => void;
  /** Go to previous step */
  handlePrevious: () => void;
  /** Jump to a specific step by index */
  handleStepClick: (stepNumber: number) => void;
  /** Whether step initialization has run (admin step 0 vs 1) */
  stepInitialized: boolean;
}

/**
 * Encapsulates project registration wizard step navigation and total steps logic.
 * Use in ProjectRegistration page to keep step logic out of the page component.
 */
export function useProjectWizardSteps(
  options: UseProjectWizardStepsOptions
): UseProjectWizardStepsResult {
  const { isEditingSubmittedProject, isDraftMode, id } = options;
  const [stepInitialized, setStepInitialized] = useState(false);

  const isAdmin = useMemo(() => {
    const user = tokenManager.getUserData();
    return user?.role === 'admin' || user?.role === 'super_admin';
  }, []);

  const {
    currentStep,
    setCurrentStep,
    setTouchedStep,
    totalSteps: baseTotalSteps,
  } = useProjectFormStore();

  const totalSteps = isAdmin ? baseTotalSteps + 1 : baseTotalSteps;

  // Initialize step based on user role (admin starts at 0, others at 1)
  useEffect(() => {
    if (!id && !isEditingSubmittedProject && !isDraftMode && !stepInitialized) {
      const targetStep = isAdmin ? 0 : 1;
      if (currentStep === 1 && isAdmin) {
        setCurrentStep(targetStep);
      }
      setStepInitialized(true);
    }
  }, [id, isAdmin, isEditingSubmittedProject, isDraftMode, stepInitialized, currentStep, setCurrentStep]);

  const handleNext = useCallback(() => {
    const lastStep = isAdmin ? totalSteps - 1 : totalSteps;
    if (currentStep < lastStep) {
      setTouchedStep(currentStep, true);
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep, totalSteps, setCurrentStep, setTouchedStep, isAdmin]);

  const handlePrevious = useCallback(() => {
    const minStep = isAdmin ? 0 : 1;
    if (currentStep > minStep) {
      setTouchedStep(currentStep, true);
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep, setCurrentStep, setTouchedStep, isAdmin]);

  const handleStepClick = useCallback(
    (stepNumber: number) => {
      setCurrentStep(stepNumber);
      setTouchedStep(stepNumber, true);
    },
    [setCurrentStep, setTouchedStep]
  );

  return {
    totalSteps,
    isAdmin,
    handleNext,
    handlePrevious,
    handleStepClick,
    stepInitialized,
  };
}
