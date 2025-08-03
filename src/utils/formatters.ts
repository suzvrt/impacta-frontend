/**
 * Format currency values according to Brazilian standards
 * - Thousands separator: . (dot)
 * - Decimal separator: , (comma)
 * - Example: 150000 -> "150.000,00"
 */
export const formatCurrency = (value: number, includeCurrency = true): string => {
  const formattedValue = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

  return includeCurrency ? `R$ ${formattedValue}` : formattedValue;
};

/**
 * Format large numbers with abbreviated units (K, M, B)
 * Using Brazilian formatting standards
 */
export const formatCompactCurrency = (value: number, includeCurrency = true): string => {
  const formattedValue = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    notation: 'compact',
    compactDisplay: 'short',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);

  return includeCurrency ? `R$ ${formattedValue}` : formattedValue;
};

/**
 * Format numbers without decimal places (for counts, etc.)
 */
export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Format percentage values
 */
export const formatPercentage = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value / 100);
};

/**
 * Format date strings to Brazilian format
 */
export const formatDate = (dateString?: string): string => {
  if (!dateString) return 'Não definido';
  
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch (error) {
    return 'Data inválida';
  }
}; 

/**
 * Formats a metric value as integer or decimal based on metric key and heuristics.
 * Handles both system and user-defined metrics (English and Portuguese).
 */
export const formatMetricValue = (value: any, metricKey: string): string => {
  // Handle non-numeric values
  if (value === null || value === undefined) {
    return '-';
  }
  
  // Convert to number if it's a string
  const numericValue = typeof value === 'string' ? parseFloat(value) : value;
  
  // Check if it's a valid number
  if (typeof numericValue !== 'number' || isNaN(numericValue)) {
    return value?.toString() || '-';
  }

  // Core list (English)
  const integerMetrics = [
    'jobs_created', 'families_benefited', 'students_educated', 'patients_treated', 'houses_built',
    'meals_provided', 'books_donated', 'volunteers_mobilized', 'communities_reached', 'skills_trained',
    'medical_consultations', 'vaccines_administered', 'school_supplies_donated', 'sports_equipment_donated',
    'cultural_events_organized', 'digital_literacy_trained', 'entrepreneurship_trained', 'women_empowered',
    'children_protected', 'elderly_supported', 'disability_inclusion', 'indigenous_communities_supported',
    'rural_development_beneficiaries', 'urban_renewal_beneficiaries', 'disaster_relief_beneficiaries',
    'food_security_beneficiaries', 'sanitation_beneficiaries', 'renewable_energy_beneficiaries',
    'economic_development_beneficiaries', 'infrastructure_beneficiaries', 'capacity_building_beneficiaries'
  ];

  // Heuristic for Portuguese and user-defined metrics
  const integerPatterns = [
    /pessoas?/, /fam[ií]lias?/, /empregos?/, /crian[çc]as?/, /idosos?/, /mulheres?/, /volunt[áa]rios?/, /casas?/, /eventos?/, /consultas?/, /doa[çc][aã]o/, /doado/, /treinad[ao]s?/
  ];

  if (
    integerMetrics.includes(metricKey) ||
    integerPatterns.some((pattern) => pattern.test(metricKey.toLowerCase()))
  ) {
    return Math.round(numericValue).toString();
  }

  // Fallback: if value is integer, show as integer
  if (numericValue % 1 === 0) {
    return numericValue.toString();
  }

  // Default: 1 decimal place
  return numericValue.toFixed(1);
}; 