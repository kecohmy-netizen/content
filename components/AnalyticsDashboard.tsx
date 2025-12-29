
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const mockData = [
  { name: 'Mon', usage: 4000, latency: 240, success: 98 },
  { name: 'Tue', usage: 3000, latency: 139, success: 95 },
  { name: 'Wed', usage: 2000, latency: 980, success: 82 },
  { name: 'Thu', usage: 2780, latency: 390, success: 99 },
  { name: 'Fri', usage: 1890, latency: 480, success: 97 },
  { name: 'Sat', usage: 2390, latency: 380, success: 96 },
  { name: 'Sun', usage: 3490, latency: 430, success: 99 },
];

const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Invocations', val: '1.2M', delta: '+12%', color: 'text-cyan-400' },
          { label: 'Avg Latency', val: '412ms', delta: '-8ms', color: 'text-purple-400' },
          { label: 'Token Efficiency', val: '92.4%', delta: '+1.4%', color: 'text-emerald-400' },
          { label: 'Monthly Spend', val: '$2,410', delta: '+5%', color: 'text-slate-100' },
        ].map((s, i) => (
          <div key={i} className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 glass">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{s.label}</div>
            <div className={`text-3xl font-bold ${s.color} mb-1`}>{s.val}</div>
            <div className="text-[10px] font-mono font-bold text-slate-600">{s.delta} from last period</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 glass h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-slate-200">Volume & Traffic</h3>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Past 7 Days</div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#22d3ee' }}
                />
                <Area type="monotone" dataKey="usage" stroke="#06b6d4" fillOpacity={1} fill="url(#colorUsage)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 glass h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg text-slate-200">Execution Success (%)</h3>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Reliability Matrix</div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                />
                <Bar dataKey="success" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
