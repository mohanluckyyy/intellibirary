import React from 'react';
import { 
  BookOpen, 
  Users, 
  ArrowLeftRight, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const StatsCard = ({ title, value, change, icon: Icon, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6 border-white/5 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}-500/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-${color}-500/20 transition-all`} />
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 bg-${color}-500/20 rounded-xl border border-${color}-500/20`}>
        <Icon className={`text-${color}-400 w-6 h-6`} />
      </div>
      {change && (
        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
          <TrendingUp className="w-3 h-3" />
          {change}
        </span>
      )}
    </div>
    <div className="relative">
      <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">{title}</h3>
      <p className="text-3xl font-display font-bold">{value}</p>
    </div>
  </motion.div>
);

const data = [
  { name: 'Mon', issued: 400, returned: 240 },
  { name: 'Tue', issued: 300, returned: 139 },
  { name: 'Wed', issued: 200, returned: 980 },
  { name: 'Thu', issued: 278, returned: 390 },
  { name: 'Fri', issued: 189, returned: 480 },
  { name: 'Sat', issued: 239, returned: 380 },
  { name: 'Sun', issued: 349, returned: 430 },
];

const activityData = [
  { time: '2h ago', user: 'Sarah Johnson', action: 'Borrowed', item: 'Deep Learning with Python', color: 'blue' },
  { time: '4h ago', user: 'Alex Chen', action: 'Returned', item: 'Algorithms 4th Ed', color: 'emerald' },
  { time: '5h ago', user: 'Maria Garcia', action: 'Enrolled', item: 'Membership Upgrade', color: 'purple' },
  { time: '1d ago', user: 'Kevin Hart', action: 'Fine Paid', item: '$15.00 overdue charge', color: 'amber' },
];

const Dashboard = () => {
  const { profile, isAdmin } = useAuth();

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight">System Overview</h1>
          <p className="text-slate-400 text-sm mt-1">IntelliLibrary real-time monitoring dashboard</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 glass rounded-xl text-sm border border-white/5">
          <Calendar className="w-4 h-4 text-blue-400" />
          <span className="font-medium text-slate-300">May 12, 2026</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Books" value="12,482" change="+2.4%" icon={BookOpen} color="blue" />
        <StatsCard title="Issued Books" value="1,240" change="+12.5%" icon={ArrowLeftRight} color="purple" />
        <StatsCard title="Active Students" value="3,842" change="+4.2%" icon={Users} color="cyan" />
        <StatsCard title="Pending Fines" value="$1,840" change="-8.1%" icon={AlertCircle} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 border-white/5">
          <div className="flex justify-between items-end mb-8">
             <div>
                <h3 className="text-xl font-display font-bold">Lending Activity</h3>
                <p className="text-slate-500 text-xs mt-1 uppercase tracking-widest font-bold">Last 7 Days</p>
             </div>
             <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                   <div className="w-2 h-2 rounded-full bg-blue-500" />
                   Issued
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                   <div className="w-2 h-2 rounded-full bg-cyan-400" />
                   Returned
                </div>
             </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIssued" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorReturned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                   dataKey="name" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12 }} 
                   dy={10}
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                   itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="issued" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIssued)" strokeWidth={3} />
                <Area type="monotone" dataKey="returned" stroke="#22d3ee" fillOpacity={1} fill="url(#colorReturned)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8 border-white/5 flex flex-col">
          <h3 className="text-xl font-display font-bold mb-6">Recent Activity</h3>
          <div className="space-y-6 flex-1">
            {activityData.map((activity, i) => (
              <div key={i} className="flex gap-4 group">
                <div className={`mt-1 w-2 h-2 rounded-full bg-${activity.color}-500 shadow-lg shadow-${activity.color}-500/40 shrink-0`} />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-0.5">
                    <p className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">{activity.user}</p>
                    <span className="text-[10px] text-slate-500 font-medium">{activity.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <span className="font-bold text-slate-300">{activity.action}</span> "{activity.item}"
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 py-3 w-full glass rounded-xl text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all">
            View All Logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-white/5 flex items-center gap-6"
         >
            <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-xl shadow-blue-500/40">
               <CheckCircle2 className="text-white w-8 h-8" />
            </div>
            <div>
               <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">Health Status</p>
               <h4 className="text-lg font-bold">System Online</h4>
            </div>
         </motion.div>

         <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-purple-600/20 to-pink-500/20 border border-white/5 flex items-center gap-6"
         >
            <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center shadow-xl shadow-purple-500/40">
               <Clock className="text-white w-8 h-8" />
            </div>
            <div>
               <p className="text-xs font-bold text-purple-400 uppercase tracking-widest">Late Returns</p>
               <h4 className="text-lg font-bold">24 Items Pending</h4>
            </div>
         </motion.div>

         <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-amber-600/20 to-orange-500/20 border border-white/5 flex items-center gap-6"
         >
            <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center shadow-xl shadow-amber-500/40">
               <Users className="text-white w-8 h-8" />
            </div>
            <div>
               <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Library Traffic</p>
               <h4 className="text-lg font-bold">High Density</h4>
            </div>
         </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
