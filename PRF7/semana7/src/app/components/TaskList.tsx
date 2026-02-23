import { Task } from '../lib/api';
import { useTranslation } from 'react-i18next';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  const { t } = useTranslation('task');

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">{t('title')}</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-600">{t('message.noTasks')}</p>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white p-4 rounded-lg shadow-md border">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className={`text-lg font-semibold ${task.ejecutada ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {task.descripcionTarea}
                  </h3>
                  <p className="text-sm text-gray-600">{t('label.responsible')}: {task.nombreResponsable}</p>
                  <p className="text-sm text-gray-600">{t('label.email')}: {task.correoElectronico}</p>
                  <p className="text-sm text-gray-600">{t('label.deadline')}: {new Date(task.fechaPlazo).toLocaleString('es-CL', { dateStyle: 'long', timeStyle: 'short', hour12: false })}</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${task.ejecutada ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {task.ejecutada ? t('status.executed') : t('status.pending')}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEdit(task)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                  >
                    {t('button.edit', { ns: 'common' })}
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    {t('button.delete', { ns: 'common' })}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}