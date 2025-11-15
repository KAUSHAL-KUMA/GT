import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:2000';
const API_URL = `${BASE_URL}/api/airplanes`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create a new airplane
export const createAirplane = async (airplaneData) => {
  try {
    const response = await api.post('/', airplaneData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get all airplanes
export const getAllAirplanes = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get airplane by ID
export const getAirplaneById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Update airplane
export const updateAirplane = async (id, airplaneData) => {
  try {
    const response = await api.put(`/${id}`, airplaneData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Delete airplane
export const deleteAirplane = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get airplanes by status
export const getAirplanesByStatus = async (status) => {
  try {
    const response = await api.get(`/status/${status}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

