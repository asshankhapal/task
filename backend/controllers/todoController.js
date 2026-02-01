import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const getTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch todo' });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, description = '', status = 'pending' } = req.body;
    const todo = new Todo({ title, description, status });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const updates = req.body;
    // run validators so `status` enum and other rules are enforced
    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true, context: 'query' });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};

export const migrateDescriptions = async (req, res) => {
  try {
    const result = await Todo.updateMany({ description: { $exists: false } }, { $set: { description: '' } });
    res.json({ ok: true, matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: 'Migration failed', details: err.message });
  }
};
