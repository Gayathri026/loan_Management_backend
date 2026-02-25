import client from './axiosClient';

export const authApi = {
  login: (data) => client.post('/auth/login', data),
  register: (data) => client.post('/auth/register', data),
  refresh: (refreshToken) => client.post('/auth/refresh', { refreshToken })
};

export const loanApi = {
  dashboard: () => client.get('/dashboard'),
  apply: (payload) => client.post('/loans/apply', payload),
  myLoans: () => client.get('/loans/my'),
  allLoans: () => client.get('/loans/all'),
  approve: (id) => client.put(`/loans/approve/${id}`),
  reject: (id) => client.put(`/loans/reject/${id}`),
  emiSchedule: (id) => client.get(`/loans/emi/${id}`)
};

export const paymentApi = {
  payEmi: (emiId, paymentMode) => client.post(`/emi/pay/${emiId}?paymentMode=${paymentMode}`),
  transactions: (page = 0, size = 10) => client.get(`/user/transactions?page=${page}&size=${size}`),
  downloadReceipt: (transactionId) => client.get(`/user/receipt/${transactionId}`, { responseType: 'blob' })
};
