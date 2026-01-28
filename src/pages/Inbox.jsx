import React from 'react';
import Layout from '../components/layout/Layout';
import TaskList from '../components/tasks/TaskList';
import { SlidersHorizontal } from 'lucide-react';

const Inbox = () => {
    return (
        <Layout>
            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        Inbox
                    </h1>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <SlidersHorizontal size={16} />
                        <span>View</span>
                    </div>
                </div>
                
                {/* Task List */}
                <TaskList />
            </div>
        </Layout>
    );
};

export default Inbox;
