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