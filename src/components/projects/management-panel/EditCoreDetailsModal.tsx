import React, { useState, useEffect } from 'react';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Textarea } from '../../ui/Textarea';
import { Select } from '../../ui/Select';
import { Label } from '../../ui/Label';
import { useToast } from '../../../hooks/useToast';
import { projectManagementApi } from '../../../services/projectManagementApi';
import { Project } from '../../../interfaces/Project';
import { IMPACT_AREAS } from '../../../constants/impact-areas';

interface EditCoreDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  onSuccess: () => void;
}


const BRAZILIAN_STATES = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
];

const DISBURSEMENT_METHODS = [
  { value: 'by_phases', label: 'Por Fases' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'quarterly', label: 'Trimestral' },
  { value: 'annual', label: 'Anual' },
  { value: 'lump_sum', label: 'Valor Único' },
];

export const EditCoreDetailsModal: React.FC<EditCoreDetailsModalProps> = ({
  isOpen,
  onClose,
  project,
  onSuccess,
}) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    project_name: project.name || '',
    executive_summary: project.executiveSummary || '',
    general_objective: project.generalObjective || '',
    specific_objectives: project.specificObjectives || [''],
    primary_impact_area: project.primaryImpactArea || '',
    sdgs: project.sdgs || [],
    project_city: project.projectCity || '',
    project_state: project.projectState || '',
    project_country: project.projectCountry || 'Brasil',
    project_region: project.projectRegion || '',
    full_description: project.description || '',
    target_audience_profile: project.targetAudienceProfile || '',
    estimated_beneficiaries: project.estimatedBeneficiaries || 0,
    methodology: project.methodology || '',
    start_date: project.startDate ? new Date(project.startDate).toISOString().split('T')[0] : '',
    end_date: project.endDate ? new Date(project.endDate).toISOString().split('T')[0] : '',
    duration_months: project.durationMonths || undefined,
    timeline_description: project.timelineDescription || '',
    success_indicators: project.successIndicators || [''],
    total_amount_requested: project.totalAmountRequested || 0,
    has_other_funding_sources: project.hasOtherFundingSources || false,
    other_funding_description: project.otherFundingDescription || '',
    other_funding_amount: project.otherFundingAmount || undefined,
    preferred_disbursement_method: project.preferredDisbursementMethod || 'by_phases',
    disbursement_notes: project.disbursementNotes || '',
  });

  useEffect(() => {
    if (isOpen && project) {
      setFormData({
        project_name: project.name || '',
        executive_summary: project.executiveSummary || '',
        general_objective: project.generalObjective || '',
        specific_objectives: project.specificObjectives || [''],
        primary_impact_area: project.primaryImpactArea || '',
        sdgs: project.sdgs || [],
        project_city: project.projectCity || '',
        project_state: project.projectState || '',
        project_country: project.projectCountry || 'Brasil',
        project_region: project.projectRegion || '',
        full_description: project.description || '',
        target_audience_profile: project.targetAudienceProfile || '',
        estimated_beneficiaries: project.estimatedBeneficiaries || 0,
        methodology: project.methodology || '',
        start_date: project.startDate ? new Date(project.startDate).toISOString().split('T')[0] : '',
        end_date: project.endDate ? new Date(project.endDate).toISOString().split('T')[0] : '',
        duration_months: project.durationMonths || undefined,
        timeline_description: project.timelineDescription || '',
        success_indicators: project.successIndicators || [''],
        total_amount_requested: project.totalAmountRequested || 0,
        has_other_funding_sources: project.hasOtherFundingSources || false,
        other_funding_description: project.otherFundingDescription || '',
        other_funding_amount: project.otherFundingAmount || undefined,
        preferred_disbursement_method: project.preferredDisbursementMethod || 'by_phases',
        disbursement_notes: project.disbursementNotes || '',
      });
    }
  }, [isOpen, project]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    setFormData(prev => {
      const current = (prev as any)[field] as string[] | undefined;
      const safeArray = Array.isArray(current) ? current : [];
      const next = safeArray.map((item, i) => (i === index ? value : item));
      return {
        ...prev,
        [field]: next as any,
      };
    });
  };

  const addArrayItem = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof typeof prev] as string[]), ''],
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).filter((_: any, i: number) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const sanitizeArray = (arr: string[]) =>
        (Array.isArray(arr) ? arr : [])
          .map(item => item.trim())
          .filter(item => item.length > 0);

      const trimmedObjectives = sanitizeArray(formData.specific_objectives);
      if (!trimmedObjectives.length) {
        showToast('Adicione pelo menos um objetivo específico.', 'error');
        return;
      }

      const minDesc = formData.full_description.trim().length;
      if (minDesc < 100) {
        showToast('A descrição completa precisa de pelo menos 100 caracteres.', 'error');
        return;
      }

      const minTarget = formData.target_audience_profile.trim().length;
      if (minTarget < 30) {
        showToast('O perfil do público-alvo precisa de pelo menos 30 caracteres.', 'error');
        return;
      }

      const minMethod = formData.methodology.trim().length;
      if (minMethod < 50) {
        showToast('A metodologia precisa de pelo menos 50 caracteres.', 'error');
        return;
      }

      const payload = {
        ...formData,
        project_name: formData.project_name.trim(),
        executive_summary: formData.executive_summary.trim(),
        general_objective: formData.general_objective.trim(),
        specific_objectives: trimmedObjectives,
        full_description: formData.full_description.trim(),
        target_audience_profile: formData.target_audience_profile.trim(),
        methodology: formData.methodology.trim(),
        project_city: formData.project_city.trim(),
        project_state: formData.project_state.trim(),
        project_country: formData.project_country?.trim() || 'Brasil',
        project_region: formData.project_region?.trim() || undefined,
        success_indicators: sanitizeArray(formData.success_indicators),
        timeline_description: formData.timeline_description?.trim() || undefined,
        estimated_beneficiaries: Number(formData.estimated_beneficiaries) || 0,
        total_amount_requested: Number(formData.total_amount_requested) || 0,
        other_funding_description: formData.has_other_funding_sources
          ? formData.other_funding_description?.trim() || undefined
          : undefined,
        other_funding_amount: formData.has_other_funding_sources
          ? formData.other_funding_amount !== undefined
            ? Number(formData.other_funding_amount)
            : undefined
          : undefined,
      };

      await projectManagementApi.updateProjectCoreDetails(project.id, payload);
      showToast('Dados do projeto atualizados com sucesso!', 'success');
      onSuccess();
      onClose();
    } catch (error) {
      showToast('Erro ao atualizar dados do projeto.', 'error');
      console.error('Error updating project core details:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar Dados Gerais do Projeto"
    >
      <form onSubmit={handleSubmit} className="space-y-6 max-h-96 overflow-y-auto">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Informações Básicas</h3>
          
          <div>
            <Label htmlFor="project_name">Nome do Projeto *</Label>
            <Input
              id="project_name"
              value={formData.project_name}
              onChange={(e) => handleInputChange('project_name', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="executive_summary">Resumo Executivo *</Label>
            <Textarea
              id="executive_summary"
              value={formData.executive_summary}
              onChange={(e) => handleInputChange('executive_summary', e.target.value)}
              rows={3}
              required
            />
          </div>

          <div>
            <Label htmlFor="general_objective">Objetivo Geral *</Label>
            <Textarea
              id="general_objective"
              value={formData.general_objective}
              onChange={(e) => handleInputChange('general_objective', e.target.value)}
              rows={2}
              required
            />
          </div>

          <div>
            <Label>Objetivos Específicos *</Label>
            {formData.specific_objectives.map((objective, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  value={objective}
                  onChange={(e) => handleArrayChange('specific_objectives', index, e.target.value)}
                  placeholder={`Objetivo específico ${index + 1}`}
                  required
                />
                {formData.specific_objectives.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => removeArrayItem('specific_objectives', index)}
                  >
                    ✕
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => addArrayItem('specific_objectives')}
            >
              + Adicionar Objetivo
            </Button>
          </div>

          <div>
            <Label htmlFor="primary_impact_area">Área de Impacto Principal *</Label>
            <Select
              options={IMPACT_AREAS}
              value={formData.primary_impact_area}
              onChange={(e) => handleInputChange('primary_impact_area', e.target.value)}
              required
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Localização</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="project_city">Cidade *</Label>
              <Input
                id="project_city"
                value={formData.project_city}
                onChange={(e) => handleInputChange('project_city', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="project_state">Estado *</Label>
              <Select
                options={BRAZILIAN_STATES}
                value={formData.project_state}
                onChange={(e) => handleInputChange('project_state', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="project_country">País</Label>
              <Input
                id="project_country"
                value={formData.project_country}
                onChange={(e) => handleInputChange('project_country', e.target.value)}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="project_region">Região</Label>
            <Input
              id="project_region"
              value={formData.project_region}
              onChange={(e) => handleInputChange('project_region', e.target.value)}
              placeholder="Ex: Zona Leste, Centro, etc."
            />
          </div>
        </div>

        {/* Project Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Detalhes do Projeto</h3>
          
          <div>
            <Label htmlFor="full_description">Descrição Completa *</Label>
            <Textarea
              id="full_description"
              value={formData.full_description}
              onChange={(e) => handleInputChange('full_description', e.target.value)}
              rows={4}
              required
            />
          </div>

          <div>
            <Label htmlFor="target_audience_profile">Perfil do Público-Alvo *</Label>
            <Textarea
              id="target_audience_profile"
              value={formData.target_audience_profile}
              onChange={(e) => handleInputChange('target_audience_profile', e.target.value)}
              rows={2}
              required
            />
          </div>

          <div>
            <Label htmlFor="estimated_beneficiaries">Beneficiários Estimados</Label>
            <Input
              id="estimated_beneficiaries"
              type="number"
              value={String(formData.estimated_beneficiaries ?? 0)}
              onChange={(e) => handleInputChange('estimated_beneficiaries', parseInt(e.target.value) || 0)}
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="methodology">Metodologia *</Label>
            <Textarea
              id="methodology"
              value={formData.methodology}
              onChange={(e) => handleInputChange('methodology', e.target.value)}
              rows={3}
              required
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Cronograma</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start_date">Data de Início *</Label>
              <Input
                id="start_date"
                type="date"
                value={formData.start_date}
                onChange={(e) => handleInputChange('start_date', e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="end_date">Data de Término *</Label>
              <Input
                id="end_date"
                type="date"
                value={formData.end_date}
                onChange={(e) => handleInputChange('end_date', e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="duration_months">Duração (meses)</Label>
            <Input
              id="duration_months"
              type="number"
              value={formData.duration_months !== undefined ? String(formData.duration_months) : ''}
              onChange={(e) => handleInputChange('duration_months', parseInt(e.target.value) || undefined)}
              min="1"
            />
          </div>

          <div>
            <Label htmlFor="timeline_description">Descrição do Cronograma</Label>
            <Textarea
              id="timeline_description"
              value={formData.timeline_description}
              onChange={(e) => handleInputChange('timeline_description', e.target.value)}
              rows={2}
            />
          </div>

          <div>
            <Label>Indicadores de Sucesso</Label>
            {formData.success_indicators.map((indicator, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <Input
                  value={indicator}
                  onChange={(e) => handleArrayChange('success_indicators', index, e.target.value)}
                  placeholder={`Indicador ${index + 1}`}
                />
                {formData.success_indicators.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => removeArrayItem('success_indicators', index)}
                  >
                    ✕
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => addArrayItem('success_indicators')}
            >
              + Adicionar Indicador
            </Button>
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Orçamento</h3>
          
          <div>
            <Label htmlFor="total_amount_requested">Valor Total Solicitado *</Label>
            <Input
              id="total_amount_requested"
              type="number"
              value={String(formData.total_amount_requested)}
              onChange={(e) => handleInputChange('total_amount_requested', parseFloat(e.target.value) || 0)}
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="has_other_funding_sources"
              checked={formData.has_other_funding_sources}
              onChange={(e) => handleInputChange('has_other_funding_sources', e.target.checked)}
            />
            <Label htmlFor="has_other_funding_sources">Possui outras fontes de financiamento</Label>
          </div>

          {formData.has_other_funding_sources && (
            <>
              <div>
                <Label htmlFor="other_funding_description">Descrição de Outras Fontes</Label>
                <Textarea
                  id="other_funding_description"
                  value={formData.other_funding_description}
                  onChange={(e) => handleInputChange('other_funding_description', e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="other_funding_amount">Valor de Outras Fontes</Label>
                <Input
                  id="other_funding_amount"
                  type="number"
                  value={formData.other_funding_amount !== undefined ? String(formData.other_funding_amount) : ''}
                  onChange={(e) => handleInputChange('other_funding_amount', parseFloat(e.target.value) || undefined)}
                  min="0"
                  step="0.01"
                />
              </div>
            </>
          )}

          <div>
            <Label htmlFor="preferred_disbursement_method">Método de Desembolso Preferido *</Label>
            <Select
              options={DISBURSEMENT_METHODS}
              value={formData.preferred_disbursement_method}
              onChange={(e) => handleInputChange('preferred_disbursement_method', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="disbursement_notes">Notas sobre Desembolso</Label>
            <Textarea
              id="disbursement_notes"
              value={formData.disbursement_notes}
              onChange={(e) => handleInputChange('disbursement_notes', e.target.value)}
              rows={2}
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
