import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      geminiApiKey: '',
      setGeminiApiKey: (key) => set({ geminiApiKey: key }),
      
      userName: 'IT Professional',
      setUserName: (name) => set({ userName: name }),

      tasks: [
        { id: 1, text: 'Review daily server logs', completed: false },
        { id: 2, text: 'Merge dependabot PRs', completed: false },
        { id: 3, text: 'Update SSL certificates', completed: true },
      ],
      addTask: (text) => set((state) => ({ 
        tasks: [...state.tasks, { id: Date.now(), text, completed: false }] 
      })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      })),
      removeTask: (id) => set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      })),
      clearAllTasks: () => set({ tasks: [] }),
      
      // We can add more state properties here later if needed
    }),
    {
      name: 'ai-dashboard-storage', // local storage key
    }
  )
);
