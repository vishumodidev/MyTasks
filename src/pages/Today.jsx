import React from 'react';
import Layout from '../components/layout/Layout';

const Today = () => {
    return (
        <Layout>
            <div className="flex flex-col gap-6">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    Today <span className="text-xs font-normal text-gray-500 ml-2">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                </h1>
                
                <div className="text-sm text-gray-500">
                    No tasks for today.
                </div>
            </div>
        </Layout>
    );
};

export default Today;
