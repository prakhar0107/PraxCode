
import React, { useState, useEffect } from 'react';
import { Activity } from '../types';
import { analyzePatterns, suggestSchedule } from '../services/gemini';
import { Sparkles, RefreshCw, Loader2, BrainCircuit, CalendarCheck } from 'lucide-react';

interface Props {
  activities: Activity[];
  babyName: string;
}

const Insights: React.FC<Props> = ({ activities, babyName }) => {
  const [insight, setInsight] = useState<string>('');
  const [schedule, setSchedule] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<'insights' | 'schedule'>('insights');

  const fetchInsights = async () => {
    if (activities.length < 5) {
      setInsight("Start logging more activities to receive personalized AI insights about sleep and feeding patterns!");
      return;
    }
    setLoading(true);
    const result = await analyzePatterns(activities);
    setInsight(result);
    setLoading(false);
  };

  const fetchSchedule = async () => {
    setLoading(true);
    const result = await suggestSchedule(activities, babyName);
    setSchedule(result);
    setLoading(false);
  }

  useEffect(() => {
    if (activeMode === 'insights') fetchInsights();
    else fetchSchedule();
  }, [activities.length, activeMode]);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden min-h-[400px] flex flex-col">
      <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
        <div className="flex gap-4">
            <button 
                onClick={() => setActiveMode('insights')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${activeMode === 'insights' ? 'bg-white shadow-sm text-purple-600 font-bold' : 'text-slate-500 font-medium'}`}
            >
                <BrainCircuit size={18} />
                AI Insights
            </button>
            <button 
                onClick={() => setActiveMode('schedule')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${activeMode === 'schedule' ? 'bg-white shadow-sm text-purple-600 font-bold' : 'text-slate-500 font-medium'}`}
            >
                <CalendarCheck size={18} />
                Next 24h
            </button>
        </div>
        <button 
          onClick={activeMode === 'insights' ? fetchInsights : fetchSchedule}
          disabled={loading}
          className="p-2 text-slate-400 hover:text-purple-600 transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : <RefreshCw size={18} />}
        </button>
      </div>
      
      <div className="p-8 flex-grow">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
            <div className="w-16 h-16 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin mb-4" />
            <p className="font-medium animate-pulse">Gemini is analyzing your data...</p>
          </div>
        ) : (
          <div className="prose prose-slate max-w-none">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 text-purple-600 p-2.5 rounded-2xl mt-1">
                <Sparkles size={20} fill="currentColor" className="opacity-50" />
              </div>
              <div className="flex-grow">
                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                  {activeMode === 'insights' ? insight : schedule}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 bg-purple-50 text-purple-500 text-[10px] uppercase font-bold tracking-widest text-center">
        Powered by Gemini 3 Flash
      </div>
    </div>
  );
};

export default Insights;
