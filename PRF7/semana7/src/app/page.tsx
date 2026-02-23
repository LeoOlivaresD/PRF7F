import { Suspense } from 'react';
import TaskManager from './components/TaskManager';
import TaskListSkeleton from './components/TaskListSkeleton';
import { getTasks, Task } from './lib/api';

// Función auxiliar para simular demora
async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Server Component que obtiene las tareas con demora
async function TasksLoader() {
  let tasks: Task[] = [];
  try {
    // Simular demora de 3 segundos
    await delay(3000);
    tasks = await getTasks();
  } catch (error) {
    console.error('Error fetching tasks during SSR:', error);
  }

  return <TaskManager initialTasks={tasks} />;
}

export default function Page() {
  return (
    <Suspense fallback={<TaskManagerSkeleton />}>
      <TasksLoader />
    </Suspense>
  );
}

// Skeleton que replica la estructura de TaskManager
function TaskManagerSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Skeleton del formulario */}
        <div className="bg-white p-6 rounded-lg shadow-md animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="flex space-x-2">
              <div className="h-10 w-24 bg-gray-200 rounded"></div>
              <div className="h-10 w-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
        
        {/* Skeleton de la lista */}
        <TaskListSkeleton />
      </div>
    </div>
  );
}