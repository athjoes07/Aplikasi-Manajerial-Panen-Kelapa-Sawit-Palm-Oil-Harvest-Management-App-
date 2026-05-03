import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ClipboardList, Clock, CheckCircle2, User, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { useFirestore } from '../hooks/useFirestore';
import { Task } from '../types';
import { cn } from '../lib/utils';

export const Tasks = () => {
  const { t } = useTranslation();
  const { data, loading, subscribe, update } = useFirestore<Task>('tasks');

  useEffect(() => {
    const unsub = subscribe();
    return () => unsub();
  }, []);

  const handleStatusChange = async (id: string, newStatus: Task['status']) => {
    await update(id, { 
      status: newStatus,
      completedAt: newStatus === 'COMPLETED' ? new Date().toISOString() : undefined
    });
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase">MISSION SCHEDULE</h2>
          <p className="text-zinc-500 text-sm mt-1">Daily operational tasks and maintenance scheduling.</p>
        </div>
        <button className="bg-black text-white px-6 py-2 flex items-center gap-2 hover:bg-zinc-800">
          <Plus size={18} /> Schedule Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-zinc-400">Loading schedules...</div>
        ) : data.length === 0 ? (
           <div className="col-span-full py-20 text-center text-zinc-400">No active tasks scheduled.</div>
        ) : data.map((task) => (
          <div key={task.id} className="bg-white border border-zinc-200 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className={cn(
                  "px-2 py-1 text-[10px] font-bold uppercase tracking-widest",
                  task.status === 'COMPLETED' ? "bg-emerald-100 text-emerald-700" : 
                  task.status === 'PENDING' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                )}>
                  {task.status}
                </div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase">{task.type}</div>
              </div>
              
              <h4 className="text-lg font-bold tracking-tight mb-2 uppercase">{task.type} - AREA 4</h4>
              <p className="text-sm text-zinc-500 line-clamp-2 mb-4">{task.description}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <Clock size={14} /> Scheduled for {format(new Date(task.scheduledDate), 'MMM dd, yyyy')}
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <User size={14} /> Assigned to {task.assignedTo.substring(0, 8)}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 mt-auto">
               {task.status !== 'COMPLETED' ? (
                 <button 
                  onClick={() => handleStatusChange(task.id, 'COMPLETED')}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-zinc-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-black"
                 >
                   <CheckCircle2 size={16} /> Mark as Complete
                 </button>
               ) : (
                 <div className="text-center text-[10px] font-bold uppercase tracking-widest text-emerald-600 py-2">
                    Verified Task Completed
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
