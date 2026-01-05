import axios from 'axios';

const API_URL = 'http://localhost:8080/api/labels';

const axiosInstance = axios.create({
  headers: {
    'ngrok-skip-browser-warning': 'true',
  },
});

export const getLabels = async () => {
  const response = await axiosInstance.get(`${API_URL}`);
  return Array.isArray(response.data) ? response.data : response.data.labels || [];
};

export const createLabel = async (labelName: string) => {
  const response = await axiosInstance.post(`${API_URL}/create`, { name: labelName });
  return response.data;
};

export const updateLabel = async (labelId: string, labelName: string) => {
  const response = await axiosInstance.put(`${API_URL}/update`, { id: labelId, name: labelName });
  return response.data;
};

export const deleteLabel = async (labelId: string) => {
  const response = await axiosInstance.delete(`${API_URL}/delete/${labelId}`);
  return response.data;
};
