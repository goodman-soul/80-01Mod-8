import type {
  MapElder,
  VisitTask,
  PatrolStats,
  RiskAlert,
  VisitRecord,
  CreateVisitRecordDto,
} from '../types/patrol';

const API_BASE = '/api/patrol';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API Error: ${res.status}`);
  }
  return res.json();
}

export const patrolApi = {
  getMapElders: () => request<MapElder[]>('/map'),

  getTasksToday: () => request<VisitTask[]>('/tasks/today'),

  getPendingTasks: () => request<VisitTask[]>('/tasks/pending'),

  getCompletedTasks: () => request<VisitTask[]>('/tasks/completed'),

  getStats: () => request<PatrolStats>('/stats'),

  createRecord: (dto: CreateVisitRecordDto) =>
    request<VisitRecord>('/records', {
      method: 'POST',
      body: JSON.stringify(dto),
    }),

  getRiskAlerts: () => request<RiskAlert[]>('/risk-alerts'),

  getElderRecords: (elderId: string) =>
    request<VisitRecord[]>(`/records/${elderId}`),
};
