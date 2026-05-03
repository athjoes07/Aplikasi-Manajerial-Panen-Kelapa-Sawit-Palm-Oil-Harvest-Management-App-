import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Package, AlertCircle, Plus, ArrowUpRight, ArrowDownRight, Edit3 } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { InventoryItem } from '../types';
import { cn } from '../lib/utils';

export const Inventory = () => {
  const { t } = useTranslation();
  const { data, loading, subscribe, add, update } = useFirestore<InventoryItem>('inventory');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'FERTILIZER' as const,
    quantity: 0,
    unit: 'Kg',
    minThreshold: 100
  });

  useEffect(() => {
    const unsub = subscribe();
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await add({
      ...formData,
      updatedAt: new Date().toISOString()
    });
    setShowModal(false);
  };

  const handleUpdateStock = async (id: string, current: number, change: number) => {
    await update(id, {
      quantity: Math.max(0, current + change),
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase">STOCK & RESOURCES</h2>
          <p className="text-zinc-500 text-sm mt-1">Manage fertilizer and pesticide supply levels.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-6 py-2 flex items-center gap-2 hover:bg-zinc-800 transition-colors"
        >
          <Plus size={18} />
          {t('add_item')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-zinc-400">Loading inventory...</div>
        ) : data.map((item) => (
          <div key={item.id} className="bg-white border border-zinc-200 relative overflow-hidden group">
            <div className={cn(
              "absolute top-0 right-0 p-2 text-[10px] font-bold uppercase tracking-widest",
              item.quantity <= item.minThreshold ? "bg-rose-500 text-white" : "bg-zinc-100 text-zinc-400"
            )}>
              {item.type}
            </div>
            
            <div className="p-6 pt-10">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight uppercase">{item.name}</h3>
                  <div className="text-zinc-500 text-xs font-mono uppercase mt-1">LATEST UPDATE: {item.updatedAt.substring(0, 10)}</div>
                </div>
                <div className="bg-zinc-50 p-3">
                  <Package className="w-6 h-6 text-zinc-400" />
                </div>
              </div>

              <div className="mt-8 flex items-baseline gap-2">
                <span className={cn("text-4xl font-bold tracking-tighter", 
                  item.quantity <= item.minThreshold ? "text-rose-600" : "text-black"
                )}>
                  {item.quantity}
                </span>
                <span className="text-zinc-400 font-bold uppercase text-xs">{item.unit}</span>
              </div>

              <div className="mt-6 flex gap-2">
                <button 
                  onClick={() => handleUpdateStock(item.id, item.quantity, 10)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 border border-zinc-200 text-[10px] font-bold uppercase hover:bg-zinc-50"
                >
                  <ArrowUpRight size={14} /> +10
                </button>
                <button 
                  onClick={() => handleUpdateStock(item.id, item.quantity, -10)}
                  className="flex-1 flex items-center justify-center gap-1 py-2 border border-zinc-200 text-[10px] font-bold uppercase hover:bg-zinc-50"
                >
                  <ArrowDownRight size={14} /> -10
                </button>
                <button className="px-3 py-2 border border-zinc-200 hover:bg-zinc-50">
                  <Edit3 size={14} />
                </button>
              </div>

              {item.quantity <= item.minThreshold && (
                <div className="mt-4 flex items-center gap-2 text-rose-500">
                  <AlertCircle size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{t('low_stock_alert')}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md border border-black p-6 space-y-4">
            <h3 className="text-xl font-bold uppercase italic serif">Add Inventory Item</h3>
            <div className="space-y-4">
               <div>
                 <label className="text-xs font-bold uppercase text-zinc-500">Item Name</label>
                 <input 
                  type="text" 
                  className="w-full border border-zinc-200 p-2 text-sm"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                 />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-500">Type</label>
                    <select 
                      className="w-full border border-zinc-200 p-2 text-sm"
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value as any})}
                    >
                      <option value="FERTILIZER">Fertilizer</option>
                      <option value="PESTICIDE">Pesticide</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-500">Unit</label>
                    <input 
                      type="text" 
                      className="w-full border border-zinc-200 p-2 text-sm"
                      value={formData.unit}
                      onChange={e => setFormData({...formData, unit: e.target.value})}
                    />
                  </div>
               </div>
               <div className="flex gap-4">
                  <button onClick={() => setShowModal(false)} className="flex-1 py-2 border border-zinc-200 font-bold text-xs uppercase">Cancel</button>
                  <button onClick={handleSubmit} className="flex-1 py-2 bg-black text-white font-bold text-xs uppercase">Save Item</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
