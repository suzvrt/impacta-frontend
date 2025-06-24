// Session storage key for tracking successful submissions
const SUBMISSION_SUCCESS_KEY = 'project_submission_success';

/**
 * Mark a project as successfully submitted
 * This allows the success page to validate that the user actually just submitted the project
 */
export const markProjectSubmissionSuccess = (projectId: number): void => {
  const submissionData = {
    projectId,
    timestamp: Date.now()
  };
  
  sessionStorage.setItem(SUBMISSION_SUCCESS_KEY, JSON.stringify(submissionData));
};

/**
 * Check if a project submission success is valid
 * Returns true if the user just submitted this specific project recently
 */
export const isValidSubmissionAccess = (projectId: number, maxAgeMinutes: number = 10): boolean => {
  try {
    const submissionData = sessionStorage.getItem(SUBMISSION_SUCCESS_KEY);
    
    if (!submissionData) {
      return false;
    }

    const { projectId: storedProjectId, timestamp } = JSON.parse(submissionData);
    const now = Date.now();
    const timeElapsed = now - timestamp;
    const maxAllowedTime = maxAgeMinutes * 60 * 1000;

    // Validate project ID matches and submission is recent
    return storedProjectId === projectId && timeElapsed <= maxAllowedTime;
  } catch (error) {
    console.error('Error validating submission access:', error);
    return false;
  }
};

/**
 * Clear the submission success flag
 * Called after the success page is viewed to prevent re-access
 */
export const clearSubmissionSuccess = (): void => {
  sessionStorage.removeItem(SUBMISSION_SUCCESS_KEY);
}; 