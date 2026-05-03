import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Search, Calendar, MapPin, MoreHorizontal, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { useFirestore } from '../hooks/useFirestore';
import { HarvestRecord } from '../types';
import { useAuth } from '../contexts/AuthContext';

export const Harvest = () => {
  const { t } = useTranslation();
  const { profile } = useAuth();
  const { data, loading, subscribe, add, remove } = useFirestore<HarvestRecord>('harvests');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    palmType: 'Tenera',
    bunches: 0,
    weight: 0,
    location: '',
    date: format(new Date(), 'yyyy-MM-dd')
  });

  useEffect(() => {
    const unsub = subscribe();
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    
    await add({
      ...formData,
      recordedBy: profile.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setShowModal(false);
    setFormData({
      palmType: 'Tenera',
      bunches: 0,
      weight: 0,
      location: '',
      date: format(new Date(), 'yyyy-MM-dd')
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase">HARVEST LOG</h2>
          <p className="text-zinc-500 text-sm mt-1">Track and manage every bunch harvested across the phase.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-6 py-2 flex items-center gap-2 hover:bg-zinc-800 transition-colors"
        >
          <Plus size={18} />
          {t('record_harvest')}
        </button>
      </div>

      <div className="bg-white border border-zinc-200 overflow-hidden">
        <div className="p-4 border-b border-zinc-200 flex flex-wrap gap-4 items-center justify-between bg-zinc-50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by location or palm type..." 
              className="w-full pl-10 pr-4 py-2 border border-zinc-200 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-2 border border-zinc-200 bg-white text-sm flex items-center gap-2 hover:bg-zinc-50">
              <Filter size={14} /> Filter
            </button>
            <button className="px-3 py-2 border border-zinc-200 bg-white text-sm flex items-center gap-2 hover:bg-zinc-50">
              <Calendar size={14} /> Sort by Date
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-100 border-b border-zinc-200">
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Date</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Palm Type</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Bunches (FFB)</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Weight (Kg)</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Location</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif">Recorded By</th>
                <th className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-zinc-500 italic serif"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-400">{t('loading')}</td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-zinc-400">{t('no_data')}</td>
                </tr>
              ) : data.map((record) => (
                <tr key={record.id} className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs">{record.date}</td>
                  <td className="px-6 py-4 font-medium">{record.palmType}</td>
                  <td className="px-6 py-4 font-medium">{record.bunches}</td>
                  <td className="px-6 py-4 text-zinc-500">{record.weight} Kg</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <MapPin size={14} className="text-zinc-400" />
                    <span className="text-sm">{record.location}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500 uppercase">{record.recordedBy.substring(0, 8)}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 hover:bg-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-lg border border-black shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-zinc-200 bg-zinc-50">
                <h3 className="text-xl font-bold tracking-tight uppercase italic serif">{t('record_harvest')}</h3>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('date')}</label>
                    <input 
                      type="date" 
                      required
                      className="w-full border border-zinc-200 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('palm_type')}</label>
                    <select 
                      className="w-full border border-zinc-200 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                      value={formData.palmType}
                      onChange={e => setFormData({...formData, palmType: e.target.value})}
                    >
                      <option value="Tenera">Tenera</option>
                      <option value="Dura">Dura</option>
                      <option value="Pisifera">Pisifera</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('bunches')}</label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      className="w-full border border-zinc-200 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                      value={formData.bunches}
                      onChange={e => setFormData({...formData, bunches: parseInt(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('weight')}</label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      className="w-full border border-zinc-200 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                      value={formData.weight}
                      onChange={e => setFormData({...formData, weight: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('location')}</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Block A, Section 4"
                    className="w-full border border-zinc-200 p-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 border border-zinc-200 text-sm font-bold uppercase tracking-widest hover:bg-zinc-50"
                  >
                    {t('cancel')}
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-zinc-800"
                  >
                    {t('save')}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
