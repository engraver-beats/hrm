import api from './api';

// Token management
export const getToken = () => {
  return localStorage.getItem('dayflow_token');
};

export const setToken = (token) => {
  localStorage.setItem('dayflow_token', token);
};

export const removeToken = () => {
  localStorage.removeItem('dayflow_token');
};

// User data management
export const getStoredUser = () => {
  const userData = localStorage.getItem('dayflow_user');
  return userData ? JSON.parse(userData) : null;
};

export const setStoredUser = (userData) => {
  localStorage.setItem('dayflow_user', JSON.stringify(userData));
};

export const removeStoredUser = () => {
  localStorage.removeItem('dayflow_user');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getToken();
  const user = getStoredUser();
  return !!(token && user);
};

// API calls
export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProfile = async () => {
  try {
    const response = await api.get('/auth/profile');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateProfile = async (profileData) => {
  try {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const changePassword = async (passwordData) => {
  try {
    const response = await api.put('/auth/change-password', passwordData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const verifyEmail = async (token) => {
  try {
    const response = await api.post('/auth/verify-email', { token });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const logout = () => {
  removeToken();
  removeStoredUser();
};

