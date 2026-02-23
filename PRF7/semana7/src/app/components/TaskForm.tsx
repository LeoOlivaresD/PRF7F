'use client';

import { useState, useEffect } from 'react';
import { Task, TaskFormData } from '../lib/api';
import { useTranslation } from 'react-i18next';

interface TaskFormProps {
  taskToEdit?: Task;
  onSubmit: (task: TaskFormData | Omit<TaskFormData, 'nombreResponsable'>) => Promise<void>;
  onCancel: () => void;
}

export default function TaskForm({ taskToEdit, onSubmit, onCancel }: TaskFormProps) {
  const [form, setForm] = useState({
    nombreResponsable: '',
    descripcionTarea: '',
    correoElectronico: '',
    ejecutada: false,
    fechaPlazo: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation('task');

  useEffect(() => {
    if (taskToEdit) {
      setForm({
        nombreResponsable: taskToEdit.nombreResponsable,
        descripcionTarea: taskToEdit.descripcionTarea,
        correoElectronico: taskToEdit.correoElectronico,
        ejecutada: taskToEdit.ejecutada,
        fechaPlazo: taskToEdit.fechaPlazo,
      });
    } else {
      setForm({
        nombreResponsable: '',
        descripcionTarea: '',
        correoElectronico: '',
        ejecutada: false,
        fechaPlazo: '',
      });
    }
    setErrors({});
  }, [taskToEdit]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nombreResponsable.trim()) newErrors.nombreResponsable = t('error.responsibleRequired');
    if (!form.descripcionTarea.trim()) newErrors.descripcionTarea = t('error.descriptionRequired');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.correoElectronico)) newErrors.correoElectronico = t('error.invalidEmail');
    if (!form.fechaPlazo) newErrors.fechaPlazo = t('error.deadlineRequired');
    if (form.fechaPlazo && new Date(form.fechaPlazo) <= new Date()) newErrors.fechaPlazo = t('error.futureDate');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const taskData = taskToEdit ? { descripcionTarea: form.descripcionTarea, correoElectronico: form.correoElectronico, ejecutada: form.ejecutada, fechaPlazo: form.fechaPlazo } : form;
      await onSubmit(taskData);
      setForm({
        nombreResponsable: '',
        descripcionTarea: '',
        correoElectronico: '',
        ejecutada: false,
        fechaPlazo: '',
      });
      setErrors({});
    // } catch (error) {
      // Error ya manejado en onSubmit
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        {taskToEdit ? t('editTitle') : t('createTitle')}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('label.responsible')}</label>
          <input
            type="text"
            name="nombreResponsable"
            value={form.nombreResponsable}
            onChange={handleChange}
            onBlur={validate}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-500"
          />
          {errors.nombreResponsable && <p className="text-red-600 text-sm">{errors.nombreResponsable}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('label.description')}</label>
          <textarea
            name="descripcionTarea"
            value={form.descripcionTarea}
            onChange={handleChange}
            onBlur={validate}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-500"
          />
          {errors.descripcionTarea && <p className="text-red-600 text-sm">{errors.descripcionTarea}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('label.email')}</label>
          <input
            type="email"
            name="correoElectronico"
            value={form.correoElectronico}
            onChange={handleChange}
            onBlur={validate}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-500"
          />
          {errors.correoElectronico && <p className="text-red-600 text-sm">{errors.correoElectronico}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">{t('label.deadline')}</label>
          <input
            type="datetime-local"
            name="fechaPlazo"
            value={form.fechaPlazo}
            onChange={handleChange}
            onBlur={validate}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-500"
          />
          {errors.fechaPlazo && <p className="text-red-600 text-sm">{errors.fechaPlazo}</p>}
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            name="ejecutada"
            checked={form.ejecutada}
            onChange={handleChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="ml-2 block text-sm text-gray-900">{t('label.executed')}</label>
        </div>
        <div className="flex space-x-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
          >
            {loading ? t('status.saving') : taskToEdit ? t('editTitle') : t('createTitle')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
          >
            {t('button.cancel', { ns: 'common' })}
          </button>
        </div>
      </form>
    </div>
  );
}