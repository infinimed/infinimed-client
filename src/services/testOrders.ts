import { config } from '@/config';

const authHeaders = () => ({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  token: localStorage.getItem('token') as string,
});

export const getPastTestOrders = async () =>
  fetch(`${config.backendURL}/api/test-order/by-user`, {
    method: 'GET',
    headers: authHeaders(),
  });

export const getTestOrder = async (id: string) =>
  fetch(`${config.backendURL}/api/test-order/${id}`, {
    method: 'GET',
    headers: authHeaders(),
  });

export const cancelTestOrder = async (id: string) =>
  fetch(`${config.backendURL}/api/test-order/${id}/cancel`, {
    method: 'PUT',
    headers: authHeaders(),
  });
