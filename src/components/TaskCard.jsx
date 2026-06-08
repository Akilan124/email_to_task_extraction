import { useNavigate } from 'react-router-dom';
import { StatusBadge, SourceBadge } from './StatusBadge';

export default function TaskCard({ task, onToggleComplete, onDelete }) {
  const navigate = useNavigate();
  const isCompleted = task.status === 'completed';
  const isEmail = task.source === 'email';

  const deadlineDate = task.deadline ? new Date(task.deadline) : null;
  const isOverdue = deadlineDate && deadlineDate < new Date() && !isCompleted;

  return (
    <div
      className={`card group animate-fade-in ${
        isEmail ? 'border-l-2 border-l-primary-500' : ''
      } ${isCompleted ? 'opacity-70' : ''}`}
      id={`task-card-${task.id}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className={`text-base font-semibold text-white truncate ${isCompleted ? 'line-through text-gray-400' : ''}`}>
            {task.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <StatusBadge status={task.status} />
          <SourceBadge source={task.source} />
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Deadline */}
      {deadlineDate && (
        <div className={`flex items-center gap-1.5 text-xs mb-4 ${
          isOverdue ? 'text-red-400' : 'text-gray-500'
        }`}>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
          </svg>
          <span>{deadlineDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          {isOverdue && <span className="font-medium ml-1">• Overdue</span>}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-card-border
                      opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            isCompleted
              ? 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
              : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
          }`}
          id={`task-toggle-${task.id}`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
          {isCompleted ? 'Mark Pending' : 'Complete'}
        </button>

        <button
          onClick={() => navigate(`/tasks/edit/${task.id}`)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium
                     bg-surface-700 text-gray-300 hover:text-white hover:bg-surface-700/80 transition-colors"
          id={`task-edit-${task.id}`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
          </svg>
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium
                     bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors ml-auto"
          id={`task-delete-${task.id}`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
}
