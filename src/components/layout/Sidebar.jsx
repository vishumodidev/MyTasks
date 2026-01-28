import React, { useState } from 'react';
import { Inbox, Calendar, CalendarDays, Hash, ChevronDown, ChevronRight, Plus } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, count, active, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center justify-between p-2 rounded cursor-pointer group hover:bg-gray-100 ${active ? 'bg-orange-50 text-todoist-red font-medium' : 'text-gray-700'}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} className={active ? 'text-todoist-red' : 'text-gray-500'} />
        <span className="text-sm">{label}</span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400 group-hover:text-gray-600">{count}</span>
      )}
    </div>
  );
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const [isProjectsOpen, setIsProjectsOpen] = useState(true);

  // Mock data for projects
  const projects = [
    { id: 1, name: 'Getting Started 👋', color: 'text-yellow-500', count: 19 },
    // Add more mock projects if needed
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 h-full w-64 bg-todoist-sidebar pt-12 border-r border-todoist-border transform transition-transform duration-300 z-20 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
    >
        <div className="px-3 flex flex-col gap-1 mt-4">
            <SidebarItem icon={Plus} label="Add task" active={false} onClick={() => {}} className="text-todoist-red font-semibold mb-2" />
            
            <div className="mb-4"></div> {/* Spacer */}

            <SidebarItem icon={Inbox} label="Inbox" count={9} active={true} />
            <SidebarItem icon={Calendar} label="Today" count={1} />
            <SidebarItem icon={CalendarDays} label="Upcoming" />
            <SidebarItem icon={Hash} label="Filters & Labels" />
            <SidebarItem icon={Hash} label="Completed" />
        </div>

        <div className="mt-8 px-4">
            <div className="flex items-center justify-between text-gray-500 hover:text-gray-700 cursor-pointer mb-2" onClick={() => setIsProjectsOpen(!isProjectsOpen)}>
                <span className="font-semibold text-xs tracking-wider uppercase">My Projects</span>
                <div className="flex items-center">
                    <Plus size={16} className="mr-2 hover:bg-gray-200 rounded p-0.5 transition-colors" />
                    {isProjectsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </div>
            </div>
            
            {isProjectsOpen && (
                <div className="flex flex-col gap-1">
                    {projects.map(project => (
                        <div key={project.id} className="flex items-center justify-between p-2 rounded cursor-pointer hover:bg-gray-100 text-gray-700">
                             <div className="flex items-center gap-3">
                                <span className="text-lg leading-none">#</span>
                                <span className="text-sm">{project.name}</span>
                             </div>
                             <span className="text-xs text-gray-400">{project.count}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </aside>
  );
};

export default Sidebar;
