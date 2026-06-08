import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import taskApi from '../api/taskApi';

export default function AddEditTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEditing) return;
    let cancelled = false;
    (async () => {
      try {
        const task = await taskApi.getTask(id);
        if (!cancelled) setInitialValues(task);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id, isEditing]);

  const handleSubmit = async (data) => {
    try {
      if (isEditing) {
        await taskApi.updateTask(id, data);
      } else {
        await taskApi.createTask(data);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Back link */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 transition-colors"
        id="back-to-dashboard"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Back to Dashboard
      </button>

      <div className="bg-card border border-card-border rounded-2xl p-6 shadow-2xl">
        <h1 className="text-xl font-bold text-white mb-6">
          {isEditing ? 'Edit Task' : 'Add New Task'}
        </h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 mb-5">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <TaskForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/')}
            isEditing={isEditing}
          />
        )}
      </div>
    </div>
  );
}
