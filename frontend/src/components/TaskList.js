import React, { useEffect, useState } from 'react';
import API from '../api';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [search]);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks', { params: { search } });
      setTasks(res.data);
    } catch (err) {
      console.error('Fetch tasks error', err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await API.post('/tasks', { title, description: desc });
      setTitle('');
      setDesc('');
      fetchTasks();
    } catch (err) {
      console.error('Add task error', err);
    }
  };

  const toggleComplete = async (task) => {
    try {
      await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      console.error('Toggle error', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error('Delete error', err);
    }
  };

  return (
    <div>
      {/* Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        style={{ width: '100%', marginBottom: 16, padding: 8 }}
      />

      {/* Add task */}
      <form onSubmit={addTask} style={{ marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (optional)"
          style={{ width: '100%', padding: 8, marginBottom: 8 }}
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Task list */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task._id}
            style={{
              padding: 12,
              marginBottom: 8,
              background: '#fff',
              border: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                  cursor: 'pointer',
                }}
                onClick={() => toggleComplete(task)}
              >
                {task.title}
              </div>
              {task.description && (
                <div style={{ color: '#666', fontSize: 13 }}>
                  {task.description}
                </div>
              )}
            </div>
            <div>
              <button
                onClick={() => toggleComplete(task)}
                style={{ marginRight: 8 }}
              >
                {task.completed ? 'Undo' : 'Done'}
              </button>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
