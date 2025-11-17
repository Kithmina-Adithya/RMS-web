import api from './api';

export const applicationService = {
  // Submit application with CV and optional cover letter
  submitApplication: async (vacancyId: number, cvFile: File, coverLetterFile?: File) => {
    try {
      const formData = new FormData();
      formData.append('vacancy_id', vacancyId.toString());
      formData.append('cv', cvFile);

      if (coverLetterFile) {
        formData.append('cover_letter', coverLetterFile);
      }

      const response = await api.post('/public/applications/submit', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Application submission error:', error);
      // Extract backend error message if available
      if (error.response && error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }
      throw error;
    }
  },
};
