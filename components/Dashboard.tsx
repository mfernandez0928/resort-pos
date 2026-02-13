
import React from 'react';
import { 
  TrendingUp, 
  Users, 
  BedDouble, 
  Clock, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getSmartInsights } from '../services/geminiService';

const data = [
  { name: 'Mon', revenue: 4500 },
  { name: 'Tue', revenue: 5200 },
  { name: 'Wed', revenue: 4800 },
  { name: 'Thu', revenue: 6100 },
  { name: 'Fri', revenue: 8900 },
  { name: 'Sat', revenue: 9500 },
  { name: 'Sun', revenue: 8200 },
];

const Dashboard: React.FC = () => {
  const [insight, setInsight] = React.useState<string>("Loading market analysis...");

  React.useEffect(() => {
    const fetchInsight = async () => {
      const text = await getSmartInsights("Given these weekly revenue numbers: 4.5k, 5.2k, 4.8k, 6.1k, 8.9k, 9.5k, 8.2k. What is the trend and one recommendation for next weekend?");
      setInsight(text || "Error fetching insights.");
    };
    fetchInsight();
  }, []);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Resort Overview</h2>
          <p className="text-gray-500 mt-1">Daily operations and occupancy summary</p>
        </div>
        <button className="flex items-center gap-2 bg-[#0A2647] text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-[#0A2647]/20 hover:scale-[1.02] transition-transform">
          <Sparkles size={18} />
          <span>New Booking</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Today\'s Revenue', value: '$12,450', change: '+12.5%', icon: <TrendingUp className="text-green-600" />, trend: 'up' },
          { label: 'Total Guests', value: '154', change: '85% occupancy', icon: <Users className="text-blue-600" />, trend: 'neutral' },
          { label: 'Room Tabs', value: '42', change: 'Pending checkout', icon: <BedDouble className="text-purple-600" />, trend: 'neutral' },
          { label: 'Avg. Stay', value: '4.2 Days', change: '+0.5 from prev.', icon: <Clock className="text-orange-600" />, trend: 'up' }
        ].map((stat, idx) => (
          <div key={idx} className="glass-card rounded-3xl p-6 shadow-sm border-gray-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gray-50 rounded-2xl group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-3xl p-8 shadow-sm border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-gray-900">Revenue Performance</h3>
            <select className="bg-gray-50 text-sm font-medium px-4 py-2 rounded-xl border-none outline-none ring-1 ring-gray-200">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0A2647" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0A2647" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0A2647" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8 shadow-sm border-gray-100 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="text-amber-500" size={20} />
            <h3 className="text-lg font-bold text-gray-900">Resort Insights</h3>
          </div>
          <div className="flex-1 bg-amber-50/50 rounded-2xl p-6 border border-amber-100/50 relative overflow-hidden">
             <div className="relative z-10 text-sm leading-relaxed text-amber-900 whitespace-pre-wrap">
               {insight}
             </div>
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles size={80} className="text-amber-500" />
             </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Urgent Tasks</h4>
            <div className="space-y-4">
              {[
                { task: 'Replenish Champagne', urgency: 'High' },
                { task: 'Prepare VIP PH-01', urgency: 'High' },
                { task: 'Poolside Event Setup', urgency: 'Med' }
              ].map((t, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{t.task}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.urgency === 'High' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                    {t.urgency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
