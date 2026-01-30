import React, { useEffect, useState } from 'react';
import Toast from '../components/Toast.jsx';
import { createProject, fetchProjects } from '../api.js';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', image: null });
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const loadProjects = async () => {
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (error) {
      setToast({ message: 'Unable to load projects.', type: 'error' });
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3000);
  };

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.name || !formData.description || !formData.image) {
      showToast('Please complete all fields.', 'error');
      return;
    }

    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('description', formData.description);
    payload.append('image', formData.image);

    try {
      await createProject(payload);
      showToast('Project created successfully.');
      setFormData({ name: '', description: '', image: null });
      loadProjects();
    } catch (error) {
      showToast('Unable to create project.', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Projects</h1>
      <p className="mt-1 text-sm text-slate-500">Add new projects and manage the list.</p>

      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            placeholder="Project name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
            placeholder="Short description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <input
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />
        <button className="w-fit rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white">
          Add Project
        </button>
        <Toast message={toast.message} type={toast.type} />
      </form>

      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project._id} className="border-t border-slate-100">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <span className="font-medium text-slate-900">{project.name}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-600">{project.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectsPage;
