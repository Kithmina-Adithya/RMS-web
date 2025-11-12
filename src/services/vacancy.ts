import api from './api';

// Backend response types
export interface BackendVacancy {
  vacancy_id: number;
  title: string;
  department_name: string;
  description: string | null;
  requirements: string | null;
  job_type: string | null;
  work_location_type: string;
  additional_details: string | null;
  start_date: string;
  end_date: string;
}

export interface VacanciesResponse {
  success: boolean;
  message: string;
  count: number;
  data: BackendVacancy[];
}

// Frontend Vacancy type (for compatibility with existing components)
export interface Vacancy {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  start_date?: string;
  end_date?: string;
  additional_details?: string;
}

// Transform backend vacancy to frontend format
const transformVacancy = (backendVacancy: BackendVacancy): Vacancy => {
  // Parse requirements - handle if it's a JSON string or null
  let requirements: string[] = [];
  if (backendVacancy.requirements) {
    try {
      // Try to parse as JSON array
      const parsed = JSON.parse(backendVacancy.requirements);
      requirements = Array.isArray(parsed) ? parsed : [backendVacancy.requirements];
    } catch {
      // If not JSON, treat as single requirement or split by newlines
      requirements = backendVacancy.requirements
        .split('\n')
        .filter(req => req.trim().length > 0);
    }
  }

  return {
    id: backendVacancy.vacancy_id,
    title: backendVacancy.title,
    department: backendVacancy.department_name,
    location: backendVacancy.work_location_type || 'Not specified',
    type: backendVacancy.job_type || 'Not specified',
    description: backendVacancy.description || 'No description available.',
    requirements: requirements.length > 0 ? requirements : ['No specific requirements listed'],
    start_date: backendVacancy.start_date,
    end_date: backendVacancy.end_date,
    additional_details: backendVacancy.additional_details || undefined,
  };
};

export const vacancyService = {
  // Get all vacancies
  getVacancies: async (): Promise<Vacancy[]> => {
    try {
      const response = await api.get<VacanciesResponse>('/public/vacancies');
      
      if (response.data.success && response.data.data) {
        // Transform backend data to frontend format
        return response.data.data.map(transformVacancy);
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching vacancies:', error);
      throw error;
    }
  },
};
