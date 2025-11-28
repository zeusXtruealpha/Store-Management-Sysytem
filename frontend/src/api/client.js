import axios from 'axios';

const client = axios.create({
  baseURL: '/api'
});

export const getProducts = () => client.get('/products').then(res => res.data);
export const getProduct = id => client.get(`/products/${id}`).then(res => res.data);
export const updateProduct = (id, payload) => client.put(`/products/${id}`, payload).then(res => res.data);
export const deleteProduct = id => client.delete(`/products/${id}`);

export const getTransactions = (filter = '') => client.get(`/transactions${filter}`).then(res => res.data);
export const recordInward = payload => client.post('/transactions/inward', payload).then(res => res.data);
export const recordOutward = payload => client.post('/transactions/outward', payload).then(res => res.data);
export const recordDamaged = payload => client.post('/transactions/damaged', payload).then(res => res.data);

export default client;
