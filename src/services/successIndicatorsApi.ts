import { API_CONFIG } from '../config/api';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export enum IndicatorType {
  QUANTITATIVE = 'quantitative',
  QUALITATIVE = 'qualitative',
  IMPACT = 'impact',
  OUTPUT = 'output',
  OUTCOME = 'outcome',
}

export interface SuccessIndicator {
  id: number;
  projectId: number;
  indicatorName: string;
  indicatorDescription?: string;
  indicatorType: IndicatorType;
  measurementUnit?: string;
  baselineValue?: number;
  targetValue?: number;
  currentValue?: number;
  measurementFrequency?: string;
  dataSource?: string;
  verificationMethod?: string;
  isPrimaryIndicator: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSuccessIndicatorData {
  indicatorName: string;
  indicatorDescription?: string;
  indicatorType: IndicatorType;
  measurementUnit?: string;
  baselineValue?: number;
  targetValue?: number;
  currentValue?: number;
  measurementFrequency?: string;
  dataSource?: string;
  verificationMethod?: string;
  isPrimaryIndicator?: boolean;
}

export interface UpdateSuccessIndicatorData extends Partial<CreateSuccessIndicatorData> {}

export interface IndicatorProgress {
  progress: number;
  status: 'behind' | 'on_track' | 'achieved' | 'incomplete_data';
}

const BASE_URL = API_CONFIG.baseURL;

export const successIndicatorsApi = {
  // Create a new success indicator
  async create(projectId: number, data: CreateSuccessIndicatorData): Promise<ApiResponse<SuccessIndicator>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao criar indicador de sucesso');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Get all success indicators for a project
  async getAll(projectId: number, filters?: { type?: string; primary?: boolean }): Promise<ApiResponse<SuccessIndicator[]>> {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.primary) params.append('primary', 'true');

    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators?${params}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao buscar indicadores de sucesso');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Get a specific success indicator
  async getById(projectId: number, indicatorId: number): Promise<ApiResponse<SuccessIndicator>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators/${indicatorId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao buscar indicador de sucesso');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Get indicator progress
  async getProgress(projectId: number, indicatorId: number): Promise<ApiResponse<IndicatorProgress>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators/${indicatorId}/progress`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao buscar progresso do indicador');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Update a success indicator
  async update(projectId: number, indicatorId: number, data: UpdateSuccessIndicatorData): Promise<ApiResponse<SuccessIndicator>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators/${indicatorId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao atualizar indicador de sucesso');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Update current value of an indicator
  async updateCurrentValue(projectId: number, indicatorId: number, currentValue: number): Promise<ApiResponse<SuccessIndicator>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators/${indicatorId}/current-value`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ currentValue }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao atualizar valor atual do indicador');
    }

    const result = await response.json();
    return { data: result, success: true };
  },

  // Delete a success indicator
  async delete(projectId: number, indicatorId: number): Promise<ApiResponse<{ message: string }>> {
    const response = await fetch(`${BASE_URL}/projects/${projectId}/success-indicators/${indicatorId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Erro ao excluir indicador de sucesso');
    }

    const result = await response.json();
    return { data: result, success: true };
  },
}; 