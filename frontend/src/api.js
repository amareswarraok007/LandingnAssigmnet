const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const fetchProjects = async () => {
  const response = await fetch(`${API_BASE_URL}/api/projects`);
  if (!response.ok) {
    throw new Error('Failed to load projects');
  }
  return response.json();
};

export const fetchClients = async () => {
  const response = await fetch(`${API_BASE_URL}/api/clients`);
  if (!response.ok) {
    throw new Error('Failed to load clients');
  }
  return response.json();
};

export const createContact = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error('Failed to submit contact');
  }
  return response.json();
};

export const createSubscriber = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/subscribers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error('Failed to subscribe');
  }
  return response.json();
};

export const createProject = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/projects`, {
    method: 'POST',
    body: payload
  });
  if (!response.ok) {
    throw new Error('Failed to create project');
  }
  return response.json();
};

export const createClient = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/clients`, {
    method: 'POST',
    body: payload
  });
  if (!response.ok) {
    throw new Error('Failed to create client');
  }
  return response.json();
};

export const fetchContacts = async () => {
  const response = await fetch(`${API_BASE_URL}/api/contacts`);
  if (!response.ok) {
    throw new Error('Failed to load contacts');
  }
  return response.json();
};

export const fetchSubscribers = async () => {
  const response = await fetch(`${API_BASE_URL}/api/subscribers`);
  if (!response.ok) {
    throw new Error('Failed to load subscribers');
  }
  return response.json();
};
