import React, { useState } from 'react';
import { Circle, CheckCircle2 } from 'lucide-react';

const TaskItem = ({ task, onToggle }) => {
  const completed = task.completed;

  return (
    <div className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 cursor-pointer">
      <button 
        onClick={onToggle}
        className={`mt-1 text-gray-400 hover:text-gray-600 transition-colors ${completed ? 'text-gray-400' : ''}`}
      >
        {completed ? (
             <CheckCircle2 size={18} className="text-gray-400" />
        ) : (
            <Circle size={18} className="group-hover:stroke-todoist-red" />
        )}
      </button>

      <div className="flex-1 flex flex-col gap-1">
        <span className={`text-sm ${completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {task.title}
        </span>
        <div className="flex items-center gap-2 text-xs text-gray-500">
           {task.count && (
               <span className="flex items-center gap-1">
                  <span className="text-todoist-red">📞</span> {task.count}
               </span>
           )}
           <span className="text-gray-400">{task.project}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
