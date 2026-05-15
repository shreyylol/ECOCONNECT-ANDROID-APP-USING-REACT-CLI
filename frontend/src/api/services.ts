import {api} from './client';

export const authApi = {
  login: (payload: Record<string, unknown>) => api.post('/auth/login', payload),
  signup: (payload: Record<string, unknown>) => api.post('/auth/register', payload),
  me: () => api.get('/auth/me'),
};

export const mlApi = {
  classify: (formData: FormData) =>
    api.post('/ml/classify', formData, {
      headers: {'Content-Type': 'multipart/form-data'},
    }),
};

export const industryApi = {
  nearby: (params: Record<string, unknown>) => api.get('/industries/nearby', {params}),
  details: (industryId: string) => api.get(`/industries/${industryId}`),
};

export const requestApi = {
  create: (payload: Record<string, unknown>) => api.post('/requests', payload),
  mine: () => api.get('/requests/my'),
  forIndustry: () => api.get('/requests/industry'),
  details: (requestId: string) => api.get(`/requests/${requestId}`),
  updateStatus: (requestId: string, status: string) =>
    api.patch(`/requests/${requestId}/status`, {status}),
  complete: (requestId: string) => api.patch(`/requests/${requestId}/complete`),
};

export const dashboardApi = {
  user: () => api.get('/dashboard/user'),
  industry: () => api.get('/dashboard/industry'),
};

export const categoryApi = {
  list: () => api.get('/categories'),
};
