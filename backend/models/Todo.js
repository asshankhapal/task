import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'in-progress', 'done'], default: 'pending' },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Keep `completed` in sync with `status` when changing programmatically
todoSchema.pre('save', function (next) {
  this.completed = this.status === 'done';
  next();
});

todoSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update && update.status !== undefined) {
    update.completed = update.status === 'done';
    this.setUpdate(update);
  }
  next();
});

const Todo = mongoose.model('Todo', todoSchema);
export default Todo;
