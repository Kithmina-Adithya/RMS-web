import api from './api';

export const authService = {
  // Login function
  login: async (email: string, password: string) => {
    try {
      console.log('Attempting login for:', email);  
      const response = await api.post('/public/candidates/login', {
        email,
        password,
      });

      console.log('Login response:', response.data);

      // Store user data and token after successful login
      if (response.data.success && response.data.data) {
        const { token, candidate } = response.data.data;
        localStorage.setItem('authToken', token);
        localStorage.setItem('candidate', JSON.stringify(candidate));
        localStorage.setItem('isSignedIn', 'true');
      }

      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      // Extract backend error message if available
      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }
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
        localStorage.setItem('authToken', token);
        localStorage.setItem('candidate', JSON.stringify(candidate));
        localStorage.setItem('isSignedIn', 'true');
      }

      return response.data;
    } catch (error) {
      console.error('Signup error:', error);
      // Extract backend error message if available
      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }
      throw error;
    }
  },

  // Logout function
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('candidate');
    localStorage.removeItem('isSignedIn');
    window.location.href = '/';
  },

  getToken: () => localStorage.getItem("authToken"),

  // Get current user
  getCurrentUser: () => {
    const candidate = localStorage.getItem('candidate');
    return candidate ? JSON.parse(candidate) : null;
  },

  // Fetch current user from API
  fetchCurrentUser: async () => {
    try {
      const response = await api.get('/candidates/profile');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
};
