import React, { useState, useEffect, useContext } from 'react';
import API from '../api';
import {AuthContext} from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [err, setErr] = useState('');

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [loading, user, navigate]);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (error) {
      setErr('Failed to fetch tasks');
    }
  };

  useEffect(() => {
    if (user) fetchTasks(); // fetch only if user exists
  }, [user]);

  // Add or update task
  const submitTask = async () => {
    if (!title) return;
    try {
      if (editingTask) {
        const res = await API.put(`/tasks/${editingTask._id}`, { title, description });
        setTasks(tasks.map(t => (t._id === editingTask._id ? res.data : t)));
        setEditingTask(null);
      } else {
        const res = await API.post('/tasks', { title, description });
        setTasks([res.data, ...tasks]);
      }
      setTitle('');
      setDescription('');
    } catch (error) {
      setErr('Failed to save task');
    }
  };

  // Edit task
  const editTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      setErr('Failed to delete task');
    }
  };

  // Toggle completed
  const toggleCompleted = async (task) => {
    try {
      const res = await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      setTasks(tasks.map(t => (t._id === task._id ? res.data : t)));
    } catch (error) {
      setErr('Failed to update task');
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <p>Loading...</p>; // wait for auth context to load
  if (!user) return null; // redirect handled by useEffect

  return (
    <div className="auth-container-2">
      <h2>Dashboard</h2>
      <p>Welcome, {user.name || user.email}</p>

      <button onClick={handleLogout} style={{ marginBottom: 20, background: "red", color:"white", borderradius:"5px"}}>
        Logout
      </button>

      {err && <div style={{ color: 'red' }}>{err}</div>}

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ padding: 8, width: '40%' }}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={{ padding: 8, width: '40%', marginLeft: 8 }}
        />
        <button onClick={submitTask} style={{ padding: '8px 16px', marginLeft: 8 }}>
          {editingTask ? 'Update' : 'Add'}
        </button>
      </div>

      <ul>
        {tasks.map(task => (
          <li key={task._id} style={{ marginBottom: 8 }}>
            <input
              type="checkbox"
              checked={task.completed || false}
              onChange={() => toggleCompleted(task)}
              style={{ marginRight: 8 }}
            />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              <strong>{task.title}</strong> - {task.description}
            </span>
            <button onClick={() => editTask(task)} style={{ marginLeft: 10 }}>Edit</button>
            <button onClick={() => deleteTask(task._id)} style={{ marginLeft: 5, color: 'red' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
