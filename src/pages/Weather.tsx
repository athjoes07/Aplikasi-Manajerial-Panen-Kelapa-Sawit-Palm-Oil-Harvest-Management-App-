import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CloudRain, Thermometer, Wind, Cloud, Sun, Plus, History } from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { WeatherRecord } from '../types';

const WeatherCard = ({ label, value, unit, icon: Icon }: any) => (
  <div className="bg-white border border-zinc-200 p-6">
    <div className="flex items-start justify-between mb-4">
      <div className="bg-zinc-50 p-3">
        <Icon className="w-6 h-6 text-zinc-400" />
      </div>
      <div className="text-right">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{label}</h4>
        <div className="flex items-baseline justify-end gap-1">
          <span className="text-3xl font-bold tracking-tight">{value}</span>
          <span className="text-xs font-bold text-zinc-400">{unit}</span>
        </div>
      </div>
    </div>
  </div>
);

export const Weather = () => {
  const { t } = useTranslation();
  const { data, loading, subscribe } = useFirestore<WeatherRecord>('weather');

  useEffect(() => {
    const unsub = subscribe();
    return () => unsub();
  }, []);

  const latest = data[0] || { temperature: 31, rainfall: 2.1, condition: 'Party Cloudy' };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight uppercase italic serif ">METEOROLOGICAL OBS</h2>
          <p className="text-zinc-500 text-sm mt-1">Real-time weather tracking and yield impact analysis.</p>
        </div>
        <button className="bg-black text-white px-6 py-2 flex items-center gap-2 hover:bg-zinc-800 text-sm font-bold uppercase tracking-widest">
          <Plus size={18} /> Record Reading
        </button>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <WeatherCard label="Temperature" value={latest.temperature} unit="&deg;C" icon={Thermometer} />
          <WeatherCard label="Daily Rainfall" value={latest.rainfall} unit="MM" icon={CloudRain} />
          <WeatherCard label="Wind Speed" value={14} unit="KM/H" icon={Wind} />
          <WeatherCard label="Cloud Cover" value={45} unit="%" icon={Cloud} />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-zinc-200 overflow-hidden">
             <div className="p-6 border-b border-zinc-200 bg-zinc-50 flex justify-between items-center">
                <h4 className="font-bold uppercase italic serif text-sm">ENVIRONMENTAL LOG</h4>
                <History size={16} className="text-zinc-400" />
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-zinc-100 border-b border-zinc-200">
                         <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest italic serif text-zinc-500">Date</th>
                         <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest italic serif text-zinc-500">Condition</th>
                         <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest italic serif text-zinc-500">Impact</th>
                         <th className="px-6 py-3 text-[10px] font-bold uppercase tracking-widest italic serif text-zinc-500">Rain (MM)</th>
                      </tr>
                   </thead>
                   <tbody>
                      {loading ? (
                        <tr><td colSpan={4} className="p-12 text-center text-zinc-400">Retrieving satellite data...</td></tr>
                      ) : data.length === 0 ? (
                        <tr><td colSpan={4} className="p-12 text-center text-zinc-400 italic">No weather records for this period.</td></tr>
                      ) : data.map(record => (
                        <tr key={record.id} className="border-b border-zinc-100">
                           <td className="px-6 py-4 font-mono text-[10px]">{record.date}</td>
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                 {record.condition.includes('Sun') ? <Sun size={14} className="text-amber-500" /> : <CloudRain size={14} className="text-blue-500" />}
                                 <span className="text-xs uppercase font-bold">{record.condition}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-xs italic text-zinc-500">{record.impact}</td>
                           <td className="px-6 py-4 font-mono text-xs">{record.rainfall}</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>

          <div className="bg-black text-white p-8">
             <h4 className="text-xl font-bold italic serif tracking-tight mb-6">ESTATE ADVISORY</h4>
             <div className="space-y-6">
                <div className="border-l-2 border-amber-500 pl-4 py-1">
                   <h5 className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-1">Drought Caution</h5>
                   <p className="text-sm text-zinc-400">High temperatures projected for next 72 hours. Monitor young palms for water stress in phase 3.</p>
                </div>
                <div className="border-l-2 border-emerald-500 pl-4 py-1">
                   <h5 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">Fertilizer Window</h5>
                   <p className="text-sm text-zinc-400">Soil moisture levels optimal for fertilization in coastal blocks. Schedule application by Tuesday.</p>
                </div>
             </div>
             
             <div className="mt-12">
                <button className="w-full py-4 border-2 border-zinc-800 text-xs font-bold uppercase tracking-widest hover:border-zinc-500 transition-colors">
                   Analyze Growth Trends
                </button>
             </div>
          </div>
       </div>
    </div>
  );
};
