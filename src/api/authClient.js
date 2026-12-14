import axios from 'axios';

const env = import.meta.env || {};

export const AUTH_ENDPOINTS = {
  LOGIN: env.VITE_AUTH_LOGIN_PATH || env.REACT_APP_AUTH_LOGIN_PATH || '/accounts/login/',
  GOOGLE_LOGIN:
    env.VITE_AUTH_GOOGLE_LOGIN_PATH || env.REACT_APP_AUTH_GOOGLE_LOGIN_PATH || '/accounts/google-login/',
  LOGOUT: env.VITE_AUTH_LOGOUT_PATH || env.REACT_APP_AUTH_LOGOUT_PATH || '/accounts/logout/',
  SESSION: env.VITE_AUTH_SESSION_PATH || env.REACT_APP_AUTH_SESSION_PATH || '/accounts/me/',
};

export const getApiBaseUrl = () => {
  const currentEnv = import.meta.env || {};
  const raw = currentEnv.VITE_API_URL || currentEnv.REACT_APP_API_URL;
  if (!raw || typeof raw !== 'string') {
    return '';
  }
  return raw.trim().replace(/\/+$/, '');
};

const createAuthHttpClient = (baseURL) =>
  axios.create({
    baseURL,
    withCredentials: true,
    xsrfCookieName: 'csrftoken',
    xsrfHeaderName: 'X-CSRFToken',
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

export const getSafeErrorMessage = (error, fallback = 'Authentication failed. Please try again.') => {
  const data = error?.response?.data;
  if (typeof data?.detail === 'string' && data.detail.trim()) {
    return data.detail.trim();
  }
  if (typeof data?.message === 'string' && data.message.trim()) {
    return data.message.trim();
  }
  if (typeof data?.error === 'string' && data.error.trim()) {
    return data.error.trim();
  }
  if (typeof error?.message === 'string' && error.message.trim() && error.isAuthConfigError) {
    return error.message.trim();
  }
  return fallback;
};

const createConfigError = () => {
  const err = new Error('Authentication service is not configured. Please contact support.');
  err.isAuthConfigError = true;
  return err;
};

const extractUser = (data) => {
  if (!data || typeof data !== 'object') {
    return null;
  }
  if (data.user && typeof data.user === 'object') {
    return data.user;
  }
  if (data.id || data.email) {
    return data;
  }
  return null;
};

export const fetchSession = async () => {
  const baseURL = getApiBaseUrl();
  if (!baseURL) {
    return null;
  }
  const client = createAuthHttpClient(baseURL);
  const res = await client.get(AUTH_ENDPOINTS.SESSION, { withCredentials: true });
  return extractUser(res?.data);
};

export const loginWithCredentials = async (email, password) => {
  const baseURL = getApiBaseUrl();
  if (!baseURL) {
    throw createConfigError();
  }
  const client = createAuthHttpClient(baseURL);
  const res = await client.post(
    AUTH_ENDPOINTS.LOGIN,
    { email: email.trim(), password },
    { withCredentials: true }
  );
  const user = extractUser(res?.data);
  if (!user) {
    throw new Error('Unexpected authentication response from server.');
  }
  return user;
};

export const loginWithGoogleToken = async (token) => {
  const baseURL = getApiBaseUrl();
  if (!baseURL) {
    throw createConfigError();
  }
  if (!token) {
    throw new Error('Google sign-in did not return a valid token.');
  }
  const client = createAuthHttpClient(baseURL);
  const res = await client.post(
    AUTH_ENDPOINTS.GOOGLE_LOGIN,
    { token },
    { withCredentials: true }
  );
  const user = extractUser(res?.data);
  if (!user) {
    throw new Error('Google sign-in could not establish a session.');
  }
  return user;
};

export const logoutSession = async () => {
  const baseURL = getApiBaseUrl();
  if (!baseURL) {
    return;
  }
  const client = createAuthHttpClient(baseURL);
  await client.post(AUTH_ENDPOINTS.LOGOUT, {}, { withCredentials: true });
};

export const getSafeRedirectPath = (rawPath, fallback = '/home') => {
  if (typeof rawPath !== 'string') {
    return fallback;
  }
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  if (trimmed === '/login' || trimmed === '/signup') {
    return fallback;
  }
  return trimmed;
};
