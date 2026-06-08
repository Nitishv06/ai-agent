import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { CheckCircle2, Circle, Plus, Trash2, ListTodo } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TasksWidget = () => {
  const { tasks, addTask, toggleTask, removeTask } = useStore();
  const [newTaskText, setNewTaskText] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText.trim());
      setNewTaskText('');
    }
  };

  return (
    <div className="glass-panel widget-wide" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <ListTodo color="var(--accent-cyan)" />
        <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Priority Tasks</h3>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem', paddingRight: '0.5rem' }}>
        <AnimatePresence>
          {tasks.map(task => (
            <motion.div 
              key={task.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '0.75rem',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '8px',
                marginBottom: '0.5rem'
              }}
            >
              <div 
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', flex: 1 }}
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? (
                  <CheckCircle2 color="var(--success)" size={20} />
                ) : (
                  <Circle color="var(--text-secondary)" size={20} />
                )}
                <span style={{ 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                  transition: 'all 0.2s ease'
                }}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => removeTask(task.id)}
                style={{ background: 'transparent', color: 'var(--danger)', padding: '0.25rem', opacity: 0.7 }}
                className="delete-btn"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {tasks.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0' }}>
            No tasks for today. You're all caught up!
          </div>
        )}
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '0.5rem' }}>
        <input 
          type="text" 
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="Add a new task..."
          style={{ 
            flex: 1, 
            background: 'rgba(0,0,0,0.2)', 
            border: '1px solid var(--surface-border)',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            color: 'white',
            outline: 'none'
          }}
        />
        <button 
          type="submit"
          style={{ 
            background: 'var(--accent-purple)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px',
            padding: '0 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'opacity 0.2s ease'
          }}
          onMouseOver={e => e.currentTarget.style.opacity = 0.8}
          onMouseOut={e => e.currentTarget.style.opacity = 1}
        >
          <Plus size={20} />
        </button>
      </form>
    </div>
  );
};

export default TasksWidget;
