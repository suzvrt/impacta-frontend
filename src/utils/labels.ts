import { messages } from '../i18n/messages';

export function getCategoryLabel(value: string): string {
  return (
    messages.company.category?.[value as keyof typeof messages.company.category] ||
    messages.beneficiaryCompany?.category?.[value as keyof typeof messages.beneficiaryCompany.category] ||
    prettify(value)
  );
}

export function getVerificationStatusLabel(value: string): string {
  return (
    messages.company.verificationStatus?.[value as keyof typeof messages.company.verificationStatus] ||
    messages.beneficiaryCompany?.verificationStatus?.[value as keyof typeof messages.beneficiaryCompany.verificationStatus] ||
    prettify(value)
  );
}

export function getImpactMetricLabel(value: string): string {
  // Map common impact metrics to Portuguese
  const metricTranslations: Record<string, string> = {
    'co2_avoided_tons': 'Toneladas de CO₂ Evitadas',
    'water_saved_liters': 'Litros de Água Economizados',
    'income_generated_reais': 'Renda Gerada (R$)',
    'families_benefited': 'Famílias Beneficiadas',
    'jobs_created': 'Empregos Criados',
    'waste_diverted_tons': 'Toneladas de Resíduos Desviados',
    'trees_planted': 'Árvores Plantadas',
    'students_educated': 'Estudantes Educados',
    'patients_treated': 'Pacientes Atendidos',
    'houses_built': 'Casas Construídas',
    'meals_provided': 'Refeições Fornecidas',
    'books_donated': 'Livros Doados',
    'volunteers_mobilized': 'Voluntários Mobilizados',
    'communities_reached': 'Comunidades Alcançadas',
    'skills_trained': 'Pessoas Capacitadas',
    'renewable_energy_kwh': 'Energia Renovável (kWh)',
    'organic_food_kg': 'Alimentos Orgânicos (kg)',
    'recycled_materials_kg': 'Materiais Reciclados (kg)',
    'clean_water_liters': 'Água Limpa (litros)',
    'medical_consultations': 'Consultas Médicas',
    'vaccines_administered': 'Vacinas Aplicadas',
    'school_supplies_donated': 'Material Escolar Doado',
    'sports_equipment_donated': 'Equipamentos Esportivos Doados',
    'cultural_events_organized': 'Eventos Culturais Organizados',
    'digital_literacy_trained': 'Pessoas Capacitadas em Alfabetização Digital',
    'entrepreneurship_trained': 'Empreendedores Capacitados',
    'women_empowered': 'Mulheres Empoderadas',
    'children_protected': 'Crianças Protegidas',
    'elderly_supported': 'Idosos Apoiados',
    'disability_inclusion': 'Pessoas com Deficiência Incluídas',
    'indigenous_communities_supported': 'Comunidades Indígenas Apoiadas',
    'rural_development_beneficiaries': 'Beneficiários do Desenvolvimento Rural',
    'urban_renewal_beneficiaries': 'Beneficiários da Renovação Urbana',
    'disaster_relief_beneficiaries': 'Beneficiários de Socorro a Desastres',
    'food_security_beneficiaries': 'Beneficiários da Segurança Alimentar',
    'sanitation_beneficiaries': 'Beneficiários do Saneamento',
    'renewable_energy_beneficiaries': 'Beneficiários de Energia Renovável',
    'economic_development_beneficiaries': 'Beneficiários do Desenvolvimento Econômico',
    'infrastructure_beneficiaries': 'Beneficiários de Infraestrutura',
    'capacity_building_beneficiaries': 'Beneficiários de Capacitação'
  };

  return metricTranslations[value] || prettify(value);
}

export function getImpactAreaLabel(value: string): string {
  return (
    messages.projectDetails.impactAreas?.[value as keyof typeof messages.projectDetails.impactAreas] ||
    prettify(value)
  );
}

export function getProjectStatusLabel(value: string): string {
  return (
    messages.projectDetails.status?.[value as keyof typeof messages.projectDetails.status] ||
    prettify(value)
  );
}

function prettify(value: string): string {
  return value
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
} 