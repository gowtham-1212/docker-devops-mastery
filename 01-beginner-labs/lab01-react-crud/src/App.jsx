import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn Docker Volumes', completed: true },
    { id: 2, text: 'Build a CRUD App', completed: false }
  ]);
  const [input, setInput] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">Docker CRUD App</h1>
        <p className="text-slate-500">Vite + Tailwind + React in a Container</p>
      </header>

      <form onSubmit={addTask} className="flex gap-2 mb-8">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} /> Add
        </button>
      </form>

      <div className="space-y-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm group hover:border-blue-200 transition-all"
          >
            <div className="flex items-center gap-3">
              <button onClick={() => toggleTask(task.id)} className="text-slate-400 hover:text-blue-500 transition-colors">
                {task.completed ? <CheckCircle className="text-green-500" /> : <Circle />}
              </button>
              <span className={`text-lg ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                {task.text}
              </span>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed border-slate-200">
          No tasks yet. Add one above!
        </div>
      )}

      <footer className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-400 text-center">
        <p>Docker Tip: Try modifying this file in your IDE to see HMR in action!</p>
      </footer>
    </div>
  );
}

export default App;
