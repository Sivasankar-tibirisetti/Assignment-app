const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const auth = require('../middleware/authMiddleware'); // auth middleware
const Task = require('../models/task'); // Task model

// =========================
// GET all tasks for logged-in user
// =========================
router.get('/', auth, async (req, res) => {
  const { search } = req.query; // optional search query
  try {
    const query = { user: req.user.id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error('GET tasks error:', err);
    res.status(500).send('Server error');
  }
});

// =========================
// CREATE a new task
// =========================
router.post('/', auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    if (!title) return res.status(400).json({ msg: 'Title is required' });

    const newTask = new Task({
      title,
      description,
      user: req.user.id
    });

    const task = await newTask.save();
    res.status(201).json(task);
  } catch (err) {
    console.error('CREATE task error:', err);
    res.status(500).send('Server error');
  }
});

// =========================
// UPDATE a task
// =========================
router.put('/:id', auth, async (req, res) => {
  const taskId = req.params.id.trim();
  const { title, description, completed } = req.body;

  try {
    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ msg: 'Invalid task ID' });
    }
    console.log('Task ID:', taskId, 'User ID:', req.user.id);
    const task = await Task.findOne({ _id: taskId, user: req.user.id });
    console.log('Fetched task:', task);
    if (!task) return res.status(404).json({ msg: 'Task not found or not authorized' });

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (err) {
    console.error('UPDATE task error:', err);
    res.status(500).send('Server error');
  }
});

// DELETE a task
router.delete('/:id', auth, async (req, res) => {
  const taskId = req.params.id.trim(); // trim any spaces/newlines

  console.log('DELETE request - taskId:', taskId, 'userId:', req.user.id);

  try {
    // Check if taskId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      console.log('Invalid ObjectId');
      return res.status(400).json({ msg: 'Invalid task ID' });
    }

    // Fetch task from DB
    const task = await Task.findById(taskId);
    console.log('Fetched task:', task);

    if (!task) {
      console.log('Task not found');
      return res.status(404).json({ msg: 'Task not found' });
    }

    // Compare user IDs safely
    if (!task.user || task.user.toString() !== req.user.id.toString()) {
      console.log('Unauthorized: task belongs to another user');
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Delete task
    await Task.findByIdAndDelete(taskId);
    console.log('Task deleted successfully');
    res.json({ msg: 'Task removed' });
  } catch (err) {
    console.error('DELETE task error:', err); // log the actual error
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});
module.exports = router;