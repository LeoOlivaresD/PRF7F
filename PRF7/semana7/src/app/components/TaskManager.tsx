'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Task, TaskFormData, createTask, updateTask, deleteTask } from '../lib/api';
import { useTranslation } from 'react-i18next';

// Componentes de carga (fallback)
const TaskFormSkeleton = () => (
  <div className="bg-white p-6 rounded-lg shadow-md animate-pulse">
    <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="space-y-3">
      <div className="h-10 bg-gray-200 rounded"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
      <div className="h-10 bg-gray-200 rounded"></div>
    </div>
  </div>
);

const TaskListSkeleton = () => (
  <div className="space-y-4">
    <div className="h-8 bg-gray-200 rounded w-1/4 mb-4 animate-pulse"></div>
    {[1, 2, 3].map((i) => (
      <div key={i} className="bg-white p-4 rounded-lg shadow-md animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/3"></div>
      </div>
    ))}
  </div>
);

const AlertSkeleton = () => (
  <div className="p-4 rounded-md bg-gray-100 animate-pulse">
    <div className="h-5 bg-gray-200 rounded w-1/2"></div>
  </div>
);

// Carga diferida de componentes
const TaskForm = dynamic(() => import('./TaskForm'), {
  loading: () => <TaskFormSkeleton />,
  ssr: false, // Primera iteración true, segunda iteración false-> No se renderiza en el servidor, solo en cliente cuando se necesita
});

const TaskList = dynamic(() => import('./TaskList'), {
  loading: () => <TaskListSkeleton />,
  ssr: true,
});

const AlertMessage = dynamic(() => import('./AlertMessage'), {
  loading: () => <AlertSkeleton />,
  ssr: true,
});


interface TaskManagerProps {
  initialTasks: Task[];
}

export default function TaskManager({ initialTasks }: TaskManagerProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const { t } = useTranslation('task');

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  const handleEdit = (task: Task) => {
    setTaskToEdit(task);
    setShowForm(true);
    setAlert(null);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      setAlert({ message: t('message.taskDeleted'), type: 'success' });
    } catch (error) {
      setAlert({ message: (error as Error).message, type: 'error' });
    }
  };

  const handleSubmit = async (taskData: TaskFormData | Omit<TaskFormData, 'nombreResponsable'>) => {
    try {
      if (taskToEdit) {
        const updatedTask = await updateTask(taskToEdit.id, taskData as Omit<TaskFormData, 'nombreResponsable'>);
        setTasks(prev => prev.map(t => t.id === taskToEdit.id ? updatedTask : t));
        setAlert({ message: t('message.taskUpdated'), type: 'success' });
      } else {
        const newTask = await createTask(taskData as TaskFormData);
        setTasks(prev => [...prev, newTask]);
        setAlert({ message: t('message.taskCreated'), type: 'success' });
      }
      setTaskToEdit(null);
      setShowForm(false);
    } catch (error) {
      setAlert({ message: (error as Error).message, type: 'error' });
    }
  };

  const handleCancel = () => {
    console.log('Cancelando edición/creación de tarea');
    setTaskToEdit(null);
    setShowForm(false);
    setAlert(null);
  };

  const handleNewTask = () => {
    setTaskToEdit(null);
    setShowForm(true);
    setAlert(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {alert && <AlertMessage message={alert.message} type={alert.type} />}
        {!showForm && (
          <button
            onClick={handleNewTask}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Nueva Tarea
          </button>
        )}
        {showForm && (
          <TaskForm
            taskToEdit={taskToEdit || undefined}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        )}
        <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </div>
  );
}