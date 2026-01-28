import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const AddTask = ({ onAdd, onCancel }) => {
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    onAdd({ title: taskName, description });
    setTaskName('');
    setDescription('');
  };

  return (
    <div className="border border-gray-200 rounded-lg p-3 mt-2 mb-4 bg-white shadow-sm">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task name"
          className="w-full text-sm font-medium focus:outline-none mb-2"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          autoFocus
        />
        <textarea
          placeholder="Description"
          className="w-full text-xs text-gray-500 focus:outline-none resize-none mb-3"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex gap-2">
                {/* Priority/Date placeholder buttons could go here */}
                <button type="button" className="text-xs border border-gray-300 rounded px-2 py-1 hover:bg-gray-50 text-gray-500">
                    📅 Today
                </button>
            </div>
            <div className="flex gap-2">
                <button 
                    type="button" 
                    onClick={onCancel}
                    className="px-3 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    disabled={!taskName.trim()}
                    className={`px-3 py-1.5 text-xs font-semibold text-white rounded transition-colors ${!taskName.trim() ? 'bg-todoist-red/50 cursor-not-allowed' : 'bg-todoist-red hover:bg-todoist-hover'}`}
                >
                    Add task
                </button>
            </div>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
