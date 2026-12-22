import axios from 'axios';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function submitInquiry(payload) {
  const response = await axios.post(`${API_BASE_URL}/api/inquiries`, payload, {
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.data;
}
