import type { Certificate, Project } from '../data/portfolioData';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const fetchProjects = async (): Promise<Project[]> => {
  const response = await fetch(`${API_BASE_URL}/projects`);
  if (!response.ok) {
    throw new Error('Failed to load projects');
  }
  return response.json();
};

export const fetchCertificates = async (): Promise<Certificate[]> => {
  const response = await fetch(`${API_BASE_URL}/certificates`);
  if (!response.ok) {
    throw new Error('Failed to load certificates');
  }
  return response.json();
};

export const submitContact = async (payload: ContactPayload): Promise<{ message: string }> => {
  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage = 'Unable to send message';
    try {
      const data = (await response.json()) as {
        message?: string;
        errors?: Array<{ msg?: string }>;
      };
      if (data.errors?.length && data.errors[0]?.msg) {
        errorMessage = data.errors[0].msg;
      } else if (data.message) {
        errorMessage = data.message;
      }
    } catch {
      // Fall back to default error message when body is non-JSON
    }
    throw new Error(errorMessage);
  }

  return response.json();
};
