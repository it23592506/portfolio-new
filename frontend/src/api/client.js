import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export async function getPublicContent() {
  const [profile, projects, skills, experience, testimonials, settings] = await Promise.all([
    api.get('/profile'),
    api.get('/projects'),
    api.get('/skills'),
    api.get('/experience'),
    api.get('/testimonials'),
    api.get('/settings'),
  ]);

  return {
    profile: profile.data.profile,
    projects: projects.data.projects,
    skills: skills.data.skills,
    experience: experience.data.experience,
    testimonials: testimonials.data.testimonials,
    settings: settings.data.settings,
  };
}

export async function sendContactMessage(payload) {
  const response = await api.post('/contact', payload);
  return response.data;
}

export default api;