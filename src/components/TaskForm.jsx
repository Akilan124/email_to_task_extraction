import { useState, useEffect } from 'react';

const defaultValues = {
  name: '',
  description: '',
  deadline: '',
  source: 'manual',
  status: 'pending',
};

export default function TaskForm({ initialValues, onSubmit, onCancel, isEditing }) {
  const [form, setForm] = useState({ ...defaultValues, ...initialValues });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({ ...prev, ...initialValues }));
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Task name is required';
    if (!form.deadline) errs.deadline = 'Deadline is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in" id="task-form">
      {/* Task Name */}
      <div>
        <label htmlFor="task-name" className="block text-sm font-medium text-gray-300 mb-1.5">
          Task Name <span className="text-red-400">*</span>
        </label>
        <input
          id="task-name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter task name…"
          className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="task-description" className="block text-sm font-medium text-gray-300 mb-1.5">
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe the task…"
          className="input-field resize-none"
        />
      </div>

      {/* Deadline */}
      <div>
        <label htmlFor="task-deadline" className="block text-sm font-medium text-gray-300 mb-1.5">
          Deadline <span className="text-red-400">*</span>
        </label>
        <input
          id="task-deadline"
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          className={`input-field ${errors.deadline ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {errors.deadline && <p className="text-red-400 text-xs mt-1">{errors.deadline}</p>}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary flex-1" id="task-form-submit">
          {isEditing ? 'Update Task' : 'Add Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary flex-1" id="task-form-cancel">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
