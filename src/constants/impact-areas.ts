/**
 * Impact Areas Constants
 * 
 * These values must match exactly with the ImpactArea enum in the backend:
 * ehdivino-backend/src/projects/entities/project.entity.ts
 */

export interface ImpactAreaOption {
  value: string;
  label: string;
}

export const IMPACT_AREAS: ImpactAreaOption[] = [
  { value: 'education', label: 'Educação' },
  { value: 'health', label: 'Saúde' },
  { value: 'environment', label: 'Meio Ambiente' },
  { value: 'social_inclusion', label: 'Inclusão Social' },
  { value: 'entrepreneurship', label: 'Empreendedorismo' },
  { value: 'culture', label: 'Cultura' },
  { value: 'sports', label: 'Esportes' },
  { value: 'technology', label: 'Tecnologia' },
  { value: 'human_rights', label: 'Direitos Humanos' },
  { value: 'gender_equality', label: 'Igualdade de Gênero' },
  { value: 'poverty_reduction', label: 'Redução da Pobreza' },
  { value: 'rural_development', label: 'Desenvolvimento Rural' },
  { value: 'urban_development', label: 'Desenvolvimento Urbano' },
  { value: 'disaster_relief', label: 'Auxílio em Desastres' },
  { value: 'food_security', label: 'Segurança Alimentar' },
  { value: 'water_sanitation', label: 'Água e Saneamento' },
  { value: 'renewable_energy', label: 'Energia Renovável' },
  { value: 'economic_development', label: 'Desenvolvimento Econômico' },
  { value: 'infrastructure', label: 'Infraestrutura' },
  { value: 'capacity_building', label: 'Fortalecimento de Capacidades' }
];

/**
 * Validates if a value is a valid impact area
 * @param value - The value to validate
 * @returns boolean indicating if the value is valid
 */
export const isValidImpactArea = (value: string): boolean => {
  return IMPACT_AREAS.some(area => area.value === value);
};

/**
 * Gets the label for a given impact area value
 * @param value - The impact area value
 * @returns The label or undefined if not found
 */
export const getImpactAreaLabel = (value: string): string | undefined => {
  const area = IMPACT_AREAS.find(area => area.value === value);
  return area?.label;
};







