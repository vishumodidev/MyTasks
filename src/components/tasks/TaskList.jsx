import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import AddTask from './AddTask';
import { Plus } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [isAddingTask, setIsAddingTask] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "tasks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(tasksData);
    });
    return () => unsubscribe();
  }, []);

  const addTask = async (newTask) => {
    try {
        await addDoc(collection(db, "tasks"), {
            ...newTask,
            project: 'Inbox', // Default project for now
            completed: false,
            createdAt: new Date()
        });
        setIsAddingTask(false);
    } catch (e) {
        console.error("Error adding document: ", e);
    }
  };

  const toggleTaskCompletion = async (taskId, currentStatus) => {
      // Optimistic update (optional, but good for UX) or just wait for snapshot
      const taskRef = doc(db, "tasks", taskId);
      await updateDoc(taskRef, {
        completed: !currentStatus
      });
  };

  return (
    <div className="flex flex-col">
      {tasks.map(task => (
        <TaskItem 
            key={task.id} 
            task={task} 
            onToggle={() => toggleTaskCompletion(task.id, task.completed)}
        />
      ))}

      {isAddingTask ? (
        <AddTask onAdd={addTask} onCancel={() => setIsAddingTask(false)} />
      ) : (
        <button 
          onClick={() => setIsAddingTask(true)}
          className="group flex items-center gap-2 text-gray-500 hover:text-todoist-red mt-2 py-2"
        >
          <div className="flex items-center justify-center w-6 h-6 rounded-full group-hover:bg-todoist-red group-hover:text-white text-todoist-red transition-colors">
              <Plus size={16} />
          </div>
          <span className="text-sm">Add task</span>
        </button>
      )}
    </div>
  );
};

export default TaskList;
