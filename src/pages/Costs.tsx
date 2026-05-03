import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { DollarSign, Search, Calendar, Download, PieChart as PieIcon } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { CostRecord } from '../types';

export const Costs = () => {
  const { t } = useTranslation();
  const { data, loading, subscribe } = useFirestore<CostRecord>('costs');

  useEffect(() => {
    const unsub = subscribe();
    return () => unsub();
  }, []);

  const totalCosts = data.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase italic serif ">OPERATIONAL COSTS</h2>
          <p className="text-zinc-500 text-sm mt-1">Financial oversight of plantation expenditures.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border border-zinc-200 px-4 py-2 flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
            <Download size={16} /> Export
          </button>
          <button className="bg-black text-white px-6 py-2 flex items-center gap-2 hover:bg-zinc-800 text-sm font-bold uppercase tracking-widest">
            <DollarSign size={16} /> Record Expense
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <div className="lg:col-span-1 space-y-6">
            <div className="bg-zinc-900 p-6 text-white text-center">
               <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Total Expenditures</h4>
               <p className="text-4xl font-bold tracking-tighter">${totalCosts.toLocaleString()}</p>
               <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between text-[10px] font-mono text-zinc-500 uppercase">
                  <span>Q2 2026</span>
                  <span>UTILIZATION: 78%</span>
               </div>
            </div>

            <div className="bg-white border border-zinc-200 p-6">
               <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">CATEGORIES</h5>
               <div className="space-y-3">
                  {['Labor', 'Fertilizer', 'Fuel', 'Maintenance', 'Pesticide'].map((cat) => (
                    <div key={cat} className="flex justify-between items-center group cursor-pointer">
                      <span className="text-sm font-medium group-hover:text-black transition-colors">{cat}</span>
                      <div className="w-24 h-2 bg-zinc-100">
                        <div className="bg-zinc-400 h-full" style={{ width: `${Math.random() * 80 + 20}%` }} />
                      </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="lg:col-span-3 bg-white border border-zinc-200">
            <div className="p-4 border-b border-zinc-200 bg-zinc-50 flex justify-between items-center">
               <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                  <input type="text" placeholder="Search expenses..." className="w-full pl-10 pr-4 py-2 bg-white border border-zinc-200 text-xs" />
               </div>
               <div className="flex gap-2">
                  <button className="px-3 py-2 border border-zinc-200 bg-white text-xs flex items-center gap-2"><Calendar size={14} /> APR 2026</button>
                  <button className="px-3 py-2 border border-zinc-200 bg-white text-xs flex items-center gap-2"><PieIcon size={14} /> SUMMARY</button>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-zinc-100 border-b border-zinc-200">
                        <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 italic serif">Date</th>
                        <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 italic serif">Category</th>
                        <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 italic serif">Description</th>
                        <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 italic serif">Amount</th>
                     </tr>
                  </thead>
                  <tbody>
                     {loading ? (
                       <tr><td colSpan={4} className="p-12 text-center text-zinc-400">Syncing ledger...</td></tr>
                     ) : data.length === 0 ? (
                       <tr><td colSpan={4} className="p-12 text-center text-zinc-400 italic">No expense records found.</td></tr>
                     ) : data.map(cost => (
                       <tr key={cost.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
                          <td className="px-6 py-4 font-mono text-[10px]">{cost.date}</td>
                          <td className="px-6 py-4 text-xs font-bold uppercase">{cost.category}</td>
                          <td className="px-6 py-4 text-sm text-zinc-500">{cost.description}</td>
                          <td className="px-6 py-4 text-sm font-bold tracking-tight">${cost.amount.toLocaleString()}</td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};
