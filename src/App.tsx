import { useEffect } from 'react';
import { useTaskStore } from './store/useTaskStore';

export function App() {
  const { tasksState, loadTasks, resetState } = useTaskStore();

  useEffect(() => {
    loadTasks(false);
  }, [loadTasks]);

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>Список задач (FastAPI + Zustand)</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => loadTasks(false)} disabled={tasksState.status === 'loading'}>
          Загрузить данные (Успех)
        </button>
        <button onClick={() => loadTasks(true)} disabled={tasksState.status === 'loading'}>
          Симулировать ошибку 500
        </button>
        <button onClick={resetState} disabled={tasksState.status === 'loading'}>
          Сбросить (Idle)
        </button>
      </div>

      {tasksState.status === 'idle' && (
        <p style={{ color: '#666' }}>Ожидание запроса. Нажмите кнопку для загрузки.</p>
      )}

      {tasksState.status === 'loading' && (
        <div style={{ padding: '20px', background: '#f0f4f8', borderRadius: '8px' }}>
          ⏳ Загрузка данных с FastAPI-сервера...
        </div>
      )}

      {tasksState.status === 'error' && (
        <div style={{ padding: '20px', background: '#fee2e2', color: '#991b1b', borderRadius: '8px' }}>
          <strong>Ошибка запроса:</strong> {tasksState.error}
        </div>
      )}

      {tasksState.status === 'success' && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasksState.data.map((task) => (
            <li
              key={task.id}
              style={{
                padding: '12px',
                marginBottom: '8px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                display: 'flex',
                justifyContent: 'space-between',
                background: task.isCompleted ? '#f9fafb' : '#fff',
              }}
            >
              <span style={{ textDecoration: task.isCompleted ? 'line-through' : 'none' }}>
                {task.title}
              </span>
              <span style={{ fontSize: '12px', padding: '2px 8px', background: '#e5e7eb', borderRadius: '12px' }}>
                {task.priority}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;