import api from './api';

export const authService = {
  // Login function
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/public/candidates/login', {
        email,
        password,
      });

      console.log('Login response:', response.data);

      // Store user data and token after successful login
      if (response.data.success && response.data.data) {
        const { token, candidate } = response.data.data;
        localStorage.setItem('token', token);
        localStorage.setItem('candidate', JSON.stringify(candidate));
        localStorage.setItem('isSignedIn', 'true');
      }

      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Signup function
  signup: async (name: string, email: string, phone_number: string, password: string) => {
    try {
      const response = await api.post('/public/candidates/signup', {
        name,
        email,
        phone_number,
        password,
      });

      console.log('Signup response:', response.data);

      // Store user data and token after successful signup
      if (response.data.success && response.data.data) {
        const { token, candidate } = response.data.data;
        localStorage.setItem('token', token);
        localStorage.setItem('candidate', JSON.stringify(candidate));
        localStorage.setItem('isSignedIn', 'true');
      }

      return response.data;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  },

  // Logout function
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('candidate');
    localStorage.removeItem('isSignedIn');
    window.location.href = '/';
  },

  getToken: () => localStorage.getItem("token"),

  // Get current user
  getCurrentUser: () => {
    const candidate = localStorage.getItem('candidate');
    return candidate ? JSON.parse(candidate) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};
