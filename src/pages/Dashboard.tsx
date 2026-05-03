import { useTranslation } from 'react-i18next';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  Sprout, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  CloudRain
} from 'lucide-react';
import { useFirestore } from '../hooks/useFirestore';
import { HarvestRecord, InventoryItem, CostRecord } from '../types';
import { useEffect, useState } from 'react';
import { format, startOfWeek, endOfWeek, subDays } from 'date-fns';

const StatCard = ({ title, value, subValue, icon: Icon, trend }: any) => (
  <div className="bg-white p-6 border border-zinc-200">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold mt-1 tracking-tight">{value}</h3>
        {subValue && (
          <div className="flex items-center gap-1 mt-2">
            {trend === 'up' ? <TrendingUp className="text-emerald-500 w-4 h-4" /> : <TrendingDown className="text-rose-500 w-4 h-4" />}
            <span className={trend === 'up' ? "text-emerald-600 text-xs font-medium" : "text-rose-600 text-xs font-medium"}>
              {subValue}
            </span>
          </div>
        )}
      </div>
      <div className="bg-zinc-50 p-3">
        <Icon className="w-6 h-6 text-zinc-400" />
      </div>
    </div>
  </div>
);

export const Dashboard = () => {
  const { t } = useTranslation();
  const harvestStore = useFirestore<HarvestRecord>('harvests');
  const inventoryStore = useFirestore<InventoryItem>('inventory');
  const costStore = useFirestore<CostRecord>('costs');
  
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const unsub = harvestStore.subscribe();
    return () => unsub();
  }, []);

  useEffect(() => {
    // Group harvest by day for the last 7 days
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = subDays(new Date(), i);
      return {
        date: format(d, 'MMM dd'),
        fullDate: format(d, 'yyyy-MM-dd'),
        count: 0
      };
    }).reverse();

    if (harvestStore.data.length > 0) {
      const grouped = last7Days.map(day => {
        const dayHarvests = harvestStore.data.filter(h => h.date.startsWith(day.fullDate));
        const totalBunches = dayHarvests.reduce((acc, h) => acc + h.bunches, 0);
        return { ...day, bunches: totalBunches };
      });
      setChartData(grouped);
    }
  }, [harvestStore.data]);

  const totalHarvestThisWeek = harvestStore.data.reduce((acc, h) => acc + h.bunches, 0);
  const lowStockItems = inventoryStore.data.filter(item => item.quantity <= item.minThreshold);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title={t('weekly_yield')} 
          value={`${totalHarvestThisWeek} TBS`} 
          subValue="+12% from last week" 
          trend="up"
          icon={Sprout} 
        />
        <StatCard 
          title="Active Tasks" 
          value="8" 
          subValue="3 pending today" 
          trend="down"
          icon={Calendar} 
        />
        <StatCard 
          title="Avg Rainfall" 
          value="12.5mm" 
          subValue="Optimal range" 
          trend="up"
          icon={CloudRain} 
        />
        <StatCard 
          title="Budget" 
          value="$1,240" 
          subValue="85% utilized" 
          trend="up"
          icon={TrendingUp} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-zinc-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-lg italic serif tracking-tight">HARVEST PRODUCTIVITY (LAST 7 DAYS)</h4>
            <div className="text-xs font-mono text-zinc-400">UNIT: FRESH FRUIT BUNCHES</div>
          </div>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E3E0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E9299' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#8E9299' }} />
                  <Tooltip 
                    cursor={{fill: '#F5F5F0'}}
                    contentStyle={{ borderRadius: '0', border: '1px solid #141414' }}
                  />
                  <Bar dataKey="bunches" fill="#141414" radius={[0, 0, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 p-6">
          <h4 className="font-bold text-lg mb-6 italic serif tracking-tight">STOCK ALERTS</h4>
          <div className="space-y-4">
            {lowStockItems.length > 0 ? lowStockItems.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 bg-rose-50 border-l-4 border-rose-500">
                <AlertTriangle className="text-rose-500 w-5 h-5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-rose-900">{item.name}</div>
                  <div className="text-xs text-rose-700">Currently: {item.quantity} {item.unit} / Min: {item.minThreshold}</div>
                </div>
              </div>
            )) : (
              <div className="text-sm text-zinc-500 bg-zinc-50 p-4 text-center">
                All resources are well-stocked.
              </div>
            )}
          </div>
          
          <div className="mt-8">
            <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">LATEST REPORTS</h5>
             <div className="space-y-3">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex justify-between items-center py-2 border-b border-zinc-100 last:border-0 cursor-pointer hover:bg-zinc-50 transition-colors">
                    <div className="text-sm font-medium">Weekly Yield Summary - Phase {i}</div>
                    <div className="text-xs font-mono text-zinc-400">PDF</div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
