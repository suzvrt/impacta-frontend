import axios from 'axios';
import { API_CONFIG } from '../config/api';
export type AdminApiType = typeof adminApi;

export const adminApi = {
  baseURL: API_CONFIG.baseURL,

  async listUsers(): Promise<any[]> {
    const res = await axios.get<any[]>(`${API_CONFIG.baseURL}/admin/users`, { withCredentials: true });
    return Array.isArray(res.data) ? res.data : [];
  },

  async inviteUser(data: { name: string; email: string; role: 'admin' | 'super_admin' }): Promise<{ id: number }> {
    const res = await axios.post<{ id: number }>(`${API_CONFIG.baseURL}/admin/users/invite`, data, { withCredentials: true });
    return res.data as { id: number };
  },

  async updateUserRole(userId: number, role: 'admin' | 'super_admin' | 'company' | 'investor_company'): Promise<void> {
    await axios.patch<void>(`${API_CONFIG.baseURL}/admin/users/${userId}/role`, { role }, { withCredentials: true });
  },

  async updateUserStatus(userId: number, isActive: boolean): Promise<void> {
    await axios.patch<void>(`${API_CONFIG.baseURL}/admin/users/${userId}/status`, { isActive }, { withCredentials: true });
  },

  async updateBeneficiaryVerification(companyId: number, status: 'pending' | 'verified' | 'rejected'): Promise<void> {
    await axios.patch<void>(`${API_CONFIG.baseURL}/admin/companies/beneficiary/${companyId}/verification`, { status }, { withCredentials: true });
  },

  async requestCompanyCompliance(companyId: number, requestedDocuments: string[]): Promise<void> {
    await axios.post<void>(`${API_CONFIG.baseURL}/admin/companies/${companyId}/compliance/request`, { requestedDocuments }, { withCredentials: true });
  },
};


