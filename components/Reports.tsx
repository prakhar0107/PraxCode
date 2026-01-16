
import React from 'react';
import { AppData, FeedingActivity, SleepActivity, WeightActivity } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import { Droplet, Moon, Scale } from 'lucide-react';

interface Props {
  data: AppData;
}

const Reports: React.FC<Props> = ({ data }) => {
  const processFeedingData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const dayFeedings = data.activities.filter(a => 
        a.type === 'feeding' && a.timestamp.startsWith(date)
      ) as FeedingActivity[];
      
      const totalVolume = dayFeedings.reduce((sum, f) => sum + (f.volume || 0), 0);
      return { date: date.split('-').slice(1).join('/'), volume: totalVolume };
    });
  };

  const processSleepData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const daySleeps = data.activities.filter(a => 
        a.type === 'sleep' && a.timestamp.startsWith(date)
      ) as SleepActivity[];
      
      const totalSleepMinutes = daySleeps.reduce((sum, s) => sum + s.durationMinutes, 0);
      return { date: date.split('-').slice(1).join('/'), hours: (totalSleepMinutes / 60).toFixed(1) };
    });
  };

  const processWeightData = () => {
    const weightLogs = data.activities
      .filter(a => a.type === 'weight')
      .map(a => ({
        date: new Date(a.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
        weight: (a as WeightActivity).weight,
        fullDate: a.timestamp
      }))
      .sort((a, b) => a.fullDate.localeCompare(b.fullDate));

    // Include birth weight as the first point if no other logs or as the start
    const birthPoint = {
      date: 'Birth',
      weight: data.profile.birthWeight,
      fullDate: data.profile.dob
    };

    return [birthPoint, ...weightLogs];
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Growth & Trends</h1>
        <p className="text-slate-500 font-medium">Visualizing your baby's progress over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-orange-100 text-orange-600 rounded-xl">
              <Droplet size={20} />
            </div>
            <h3 className="font-bold text-slate-800">Daily Feeding Volume (ml)</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={processFeedingData()}>
                <defs>
                  <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                <Area type="monotone" dataKey="volume" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorVol)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
              <Moon size={20} />
            </div>
            <h3 className="font-bold text-slate-800">Daily Total Sleep (Hours)</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={processSleepData()}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                <Bar dataKey="hours" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm lg:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl">
              <Scale size={20} />
            </div>
            <h3 className="font-bold text-slate-800">Weight Growth (kg)</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={processWeightData()}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                <Line type="stepAfter" dataKey="weight" stroke="#10b981" strokeWidth={4} dot={{r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
