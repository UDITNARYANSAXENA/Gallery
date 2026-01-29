import { useAuth } from '@clerk/clerk-react';
import axios from 'axios';
import { useMemo } from 'react';

export const useApi = () => {
  const { getToken, isLoaded, isSignedIn, userId } = useAuth();

  console.log('[useApi] Hook status:', { isLoaded, isSignedIn, userId });

  const api = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000',
      timeout: 10000
    });

    instance.interceptors.request.use(async (config) => {
      console.log('[useApi] Request starting:', config.method.toUpperCase(), config.url);

      if (!isLoaded || !isSignedIn) {
        console.warn('[useApi] Skipping token – not loaded or not signed in');
        return config;
      }

      try {
        const token = await getToken(); 
        console.log('[useApi] Token fetched successfully');

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        } else {
          console.warn('[useApi] getToken returned null');
        }
      } catch (err) {
        console.error('[useApi] getToken error:', err.message);
      }

      return config;
    }, (error) => {
      console.error('[useApi] Request interceptor error:', error);
      return Promise.reject(error);
    });

    return instance;
  }, [getToken, isLoaded, isSignedIn]);

  return api;
};