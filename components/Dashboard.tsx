
import React from 'react';
import { AppData, TimerState, WeightActivity } from '../types';
import { Clock, Droplets, Moon, Zap, ChevronRight, BrainCircuit, Calendar, Watch, Check, BellRing, Scale } from 'lucide-react';
import Insights from './Insights';

interface Props {
  data: AppData;
  timer: TimerState;
  onAddActivity: (activity: any) => void;
  onNavigate: (tab: any) => void;
  onToggleSync: (key: keyof AppData['settings']) => void;
}

const Dashboard: React.FC<Props> = ({ data, timer, onAddActivity, onNavigate, onToggleSync }) => {
  const lastFeeding = data.activities.find(a => a.type === 'feeding');
  const lastSleep = data.activities.find(a => a.type === 'sleep');
  const lastDiaper = data.activities.find(a => a.type === 'diaper');
  const weightLogs = data.activities.filter(a => a.type === 'weight') as WeightActivity[];
  const lastWeight = weightLogs.length > 0 ? weightLogs[0] : null;

  const StatCard = ({ title, time, detail, icon: Icon, color, bg, onClick }: any) => (
    <button 
      onClick={onClick}
      className={`${bg} p-6 rounded-3xl border border-white/50 text-left transition-all hover:scale-[1.02] shadow-sm flex flex-col justify-between h-48`}
    >
      <div className="flex justify-between items-start w-full">
        <div className={`p-3 rounded-2xl ${color} bg-white shadow-sm`}>
          <Icon size={24} />
        </div>
        <ChevronRight className="text-slate-300" size={20} />
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">{title}</h3>
        <p className="text-2xl font-bold text-slate-800">{time || 'N/A'}</p>
        <p className="text-slate-400 text-xs font-medium mt-1">{detail || 'No logs yet'}</p>
      </div>
    </button>
  );

  const getRelativeTime = (isoString?: string) => {
    if (!isoString) return null;
    const diff = Date.now() - new Date(isoString).getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    if (hours > 0) return `${hours}h ${minutes}m ago`;
    return `${minutes}m ago`;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Welcome, {data.profile.name} Buddy!</h1>
          <p className="text-slate-500 mt-1 font-medium">Here's what's happening with your little one today.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => onNavigate('logs')}
                className="bg-white border border-slate-200 px-6 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
            >
                View Full Log
            </button>
        </div>
      </div>

      {timer.isRunning && (
        <div className="bg-slate-900 rounded-3xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-purple-100 border border-purple-500/20">
            <div className="flex items-center gap-4">
                <div className="p-4 bg-purple-50 rounded-2xl animate-pulse">
                    <Droplets size={28} />
                </div>
                <div>
                    <h2 className="text-xl font-bold">Active Feeding</h2>
                    <p className="text-purple-300 text-sm">Timer is running on your device and watch.</p>
                </div>
            </div>
            <div className="text-5xl font-black tracking-tighter tabular-nums text-purple-200">
                {Math.floor(timer.elapsedSeconds / 60)}:{(timer.elapsedSeconds % 60).toString().padStart(2, '0')}
            </div>
            <button 
                onClick={() => onNavigate('logs')}
                className="bg-white text-slate-900 px-8 py-3 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-all"
            >
                Finish Feeding
            </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Last Feeding" 
          time={getRelativeTime(lastFeeding?.timestamp)}
          detail={lastFeeding?.type === 'feeding' ? `${lastFeeding.volume || lastFeeding.duration}${lastFeeding.volume ? 'ml' : 'min'}` : ''}
          icon={Droplets}
          color="text-orange-500"
          bg="bg-orange-50/50"
          onClick={() => onNavigate('logs')}
        />
        <StatCard 
          title="Last Sleep" 
          time={getRelativeTime(lastSleep?.timestamp)}
          detail={lastSleep?.type === 'sleep' ? `${Math.floor(lastSleep.durationMinutes / 60)}h ${lastSleep.durationMinutes % 60}m` : ''}
          icon={Moon}
          color="text-blue-500"
          bg="bg-blue-50/50"
          onClick={() => onNavigate('logs')}
        />
        <StatCard 
          title="Last Diaper" 
          time={getRelativeTime(lastDiaper?.timestamp)}
          detail={lastDiaper?.type === 'diaper' ? lastDiaper.diaperType : ''}
          icon={Zap}
          color="text-yellow-500"
          bg="bg-yellow-50/50"
          onClick={() => onNavigate('logs')}
        />
        <StatCard 
          title="Current Weight" 
          time={lastWeight ? `${lastWeight.weight} kg` : `${data.profile.birthWeight} kg`}
          detail={lastWeight ? `Logged ${new Date(lastWeight.timestamp).toLocaleDateString()}` : "Birth Weight"}
          icon={Scale}
          color="text-emerald-500"
          bg="bg-emerald-50/50"
          onClick={() => onNavigate('logs')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <Insights activities={data.activities} babyName={data.profile.name} />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <BellRing className="text-purple-600" size={18} />
                Smart Sync
            </h3>
            <div className="space-y-4">
                <button 
                    onClick={() => onToggleSync('googleCalendarSync')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${data.settings.googleCalendarSync ? 'bg-purple-50 border-purple-200' : 'bg-slate-50 border-slate-100'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${data.settings.googleCalendarSync ? 'bg-white text-purple-600' : 'bg-white text-slate-400'}`}>
                            <Calendar size={18} />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-bold text-slate-700">Google Calendar</p>
                            <p className="text-xs text-slate-400">{data.settings.googleCalendarSync ? 'Synched' : 'Tap to enable'}</p>
                        </div>
                    </div>
                    {data.settings.googleCalendarSync && <Check size={18} className="text-purple-600" />}
                </button>

                <button 
                    onClick={() => onToggleSync('smartWatchSync')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all border ${data.settings.smartWatchSync ? 'bg-orange-50 border-orange-200' : 'bg-slate-50 border-slate-100'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${data.settings.smartWatchSync ? 'bg-white text-orange-600' : 'bg-white text-slate-400'}`}>
                            <Watch size={18} />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-bold text-slate-700">Smart Watch</p>
                            <p className="text-xs text-slate-400">{data.settings.smartWatchSync ? 'Mirrored Alerts' : 'Tap to enable'}</p>
                        </div>
                    </div>
                    {data.settings.smartWatchSync && <Check size={18} className="text-orange-600" />}
                </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Clock className="text-purple-600" size={18} />
                Health Alerts
            </h3>
            <div className="space-y-4">
                {data.vaccines.filter(v => !v.completedDate).slice(0, 2).map(v => (
                    <div key={v.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-2xl border border-red-100">
                        <Calendar className="text-red-500 mt-1" size={16} />
                        <div>
                            <p className="text-sm font-bold text-red-700">{v.name} due soon</p>
                            <p className="text-xs text-red-500">{new Date(v.dueDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))}
                {data.vaccines.length === 0 && <p className="text-sm text-slate-400 italic">No pending vaccinations.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
