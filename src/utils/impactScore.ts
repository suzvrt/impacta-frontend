import type { ProjectWithLegacy } from '../interfaces/Project';

/**
 * Temporary impact score calculation for frontend testing
 * This will be replaced by backend calculation later
 */
export const calculateTemporaryImpactScore = (project: ProjectWithLegacy): number => {
  let score = 0;
  
  // Base score for having basic project information (20 points)
  if (project.name && project.executiveSummary && project.generalObjective) {
    score += 20;
  }
  
  // Beneficiaries factor (30 points max) - More beneficiaries = higher impact
  if (project.estimatedBeneficiaries) {
    const beneficiaryScore = Math.min(30, (project.estimatedBeneficiaries / 1000) * 10);
    score += beneficiaryScore;
  }
  
  // SDG alignment factor (20 points max) - More SDGs = broader impact
  if (project.sdgs && project.sdgs.length > 0) {
    const sdgScore = Math.min(20, project.sdgs.length * 3);
    score += sdgScore;
  }
  
  // Funding efficiency factor (20 points max) - Impact per dollar
  if (project.estimatedBeneficiaries && project.totalAmountRequested > 0) {
    const beneficiariesPerThousand = project.estimatedBeneficiaries / (project.totalAmountRequested / 1000);
    const efficiencyScore = Math.min(20, beneficiariesPerThousand * 2);
    score += efficiencyScore;
  }
  
  // Project status factor (10 points max)
  switch (project.status) {
    case 'active':
      score += 10;
      break;
    case 'approved':
      score += 8;
      break;
    case 'under_review':
      score += 5;
      break;
    case 'submitted':
      score += 3;
      break;
    default:
      score += 1;
  }
  
  // Ensure score is between 0 and 100
  return Math.max(0, Math.min(100, Math.round(score)));
};

/**
 * Get impact score label based on score value
 */
export const getImpactScoreLabel = (score: number): string => {
  if (score >= 81) return 'Excelente';
  if (score >= 61) return 'Bom';
  if (score >= 31) return 'Médio';
  return 'Baixo';
};

/**
 * Get impact score color category
 */
export const getImpactScoreCategory = (score: number): 'excellent' | 'good' | 'medium' | 'low' => {
  if (score >= 81) return 'excellent';
  if (score >= 61) return 'good';
  if (score >= 31) return 'medium';
  return 'low';
}; 