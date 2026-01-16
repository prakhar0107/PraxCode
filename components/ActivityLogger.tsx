
import React, { useState, useEffect, useRef } from 'react';
import { ActivityType, TimerState } from '../types';
import { PlusCircle, Loader2, Play, Pause, RotateCcw, Calendar, Watch, Bell, BellOff, Scale } from 'lucide-react';

interface Props {
  onAdd: (activity: any) => void;
  timer: TimerState;
  setTimer: React.Dispatch<React.SetStateAction<TimerState>>;
  syncEnabled: boolean;
}

const ActivityLogger: React.FC<Props> = ({ onAdd, timer, setTimer, syncEnabled }) => {
  const [type, setType] = useState<ActivityType>('feeding');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alarmSeconds, setAlarmSeconds] = useState<number>(15 * 60); // Default 15 mins
  const [reminderEnabled, setReminderEnabled] = useState(true);
  
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (timer.isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTimer(prev => {
          const next = prev.elapsedSeconds + 1;
          if (prev.alarmAtSeconds && next === prev.alarmAtSeconds) {
            triggerAlarm();
          }
          return { ...prev, elapsedSeconds: next };
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [timer.isRunning]);

  const triggerAlarm = () => {
    if ("vibrate" in navigator) navigator.vibrate([200, 100, 200]);
    alert("Feeding timer alarm reached target duration!");
  };

  const toggleTimer = () => {
    setTimer(prev => ({ 
      ...prev, 
      isRunning: !prev.isRunning,
      alarmAtSeconds: !prev.isRunning ? alarmSeconds : prev.alarmAtSeconds 
    }));
  };

  const resetTimer = () => setTimer({ isRunning: false, startTime: null, elapsedSeconds: 0, alarmAtSeconds: null });

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const timestamp = formData.get('timestamp') as string || new Date().toISOString();
    
    let activity: any = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp,
      type,
      notes: formData.get('notes') as string
    };

    if (type === 'feeding') {
      activity = {
        ...activity,
        feedingType: formData.get('feedingType'),
        volume: Number(formData.get('volume')) || 0,
        duration: Number(formData.get('duration')) || Math.floor(timer.elapsedSeconds / 60),
        side: formData.get('side'),
        reminderSet: reminderEnabled
      };
    } else if (type === 'sleep') {
      const start = new Date(timestamp);
      const end = new Date(formData.get('endTime') as string);
      const diff = Math.max(0, Math.floor((end.getTime() - start.getTime()) / 60000));
      activity = { ...activity, endTime: formData.get('endTime'), durationMinutes: diff };
    } else if (type === 'diaper') {
      activity = { ...activity, diaperType: formData.get('diaperType') };
    } else if (type === 'weight') {
      activity = {
        ...activity,
        weight: Number(formData.get('weight')) || 0
      };
    }

    setTimeout(() => {
      onAdd(activity);
      setIsSubmitting(false);
      resetTimer();
      (e.target as HTMLFormElement).reset();
    }, 400);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 bg-purple-600 text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <PlusCircle size={24} /> Log Activity
        </h2>
      </div>

      <div className="p-6">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {(['feeding', 'sleep', 'diaper', 'weight', 'cry'] as ActivityType[]).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                type === t ? 'bg-purple-100 text-purple-700' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {type === 'feeding' && (
          <div className="mb-8 p-6 bg-slate-900 rounded-3xl text-white shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent pointer-events-none" />
            <div className="flex justify-between items-center relative z-10 mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interactive Timer</span>
              <div className="flex gap-4">
                <button onClick={() => setReminderEnabled(!reminderEnabled)} className="text-purple-400 hover:text-white transition-colors">
                  {reminderEnabled ? <Bell size={16} /> : <BellOff size={16} />}
                </button>
                <Watch size={16} className="text-purple-400" />
              </div>
            </div>
            
            <div className="text-center relative z-10">
              <div className="text-5xl font-black tracking-tighter tabular-nums mb-4 text-purple-100">
                {formatTime(timer.elapsedSeconds)}
              </div>
              
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="text-[10px] text-slate-500 uppercase font-bold">Alarm at</span>
                <select 
                  className="bg-slate-800 text-purple-200 border-none text-xs rounded px-2 py-1 outline-none"
                  value={alarmSeconds}
                  onChange={e => setAlarmSeconds(Number(e.target.value))}
                >
                  <option value={10 * 60}>10 min</option>
                  <option value={15 * 60}>15 min</option>
                  <option value={20 * 60}>20 min</option>
                  <option value={30 * 60}>30 min</option>
                </select>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={toggleTimer}
                  className={`p-4 rounded-2xl transition-all ${timer.isRunning ? 'bg-orange-500' : 'bg-purple-500'} shadow-lg`}
                >
                  {timer.isRunning ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                </button>
                <button onClick={resetTimer} className="p-4 bg-slate-700 hover:bg-slate-600 rounded-2xl transition-all shadow-lg">
                  <RotateCcw size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Log Date</label>
            <input type="datetime-local" name="timestamp" required defaultValue={new Date().toISOString().slice(0, 16)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700" />
          </div>

          {type === 'feeding' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Type</label>
                  <select name="feedingType" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700">
                    <option value="breast">Breast</option>
                    <option value="formula">Formula</option>
                    <option value="pumped">Pumped</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Volume (ml)</label>
                  <input type="number" name="volume" placeholder="e.g. 120" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Duration (min)</label>
                <input type="number" name="duration" defaultValue={timer.elapsedSeconds > 0 ? Math.floor(timer.elapsedSeconds / 60) : ''} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-bold" />
              </div>
            </>
          )}

          {type === 'weight' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Weight (kg)</label>
              <input type="number" step="0.01" name="weight" required placeholder="e.g. 4.2" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-bold" />
            </div>
          )}

          <div className="space-y-1 pt-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Notes</label>
            <textarea name="notes" placeholder="Any specific details?" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 h-24 resize-none"></textarea>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-200 flex items-center justify-center gap-2"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <PlusCircle size={20} />}
            Log Activity
          </button>
        </form>
      </div>
    </div>
  );
};

export default ActivityLogger;
