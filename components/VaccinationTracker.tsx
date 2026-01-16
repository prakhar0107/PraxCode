
import React from 'react';
import { Vaccine } from '../types';
import { Calendar, CheckCircle2, Circle, AlertCircle, Plus } from 'lucide-react';

interface Props {
  vaccines: Vaccine[];
  onAdd: (v: Vaccine) => void;
  onToggle: (id: string) => void;
}

const VaccinationTracker: React.FC<Props> = ({ vaccines, onAdd, onToggle }) => {
  const handleAddDefault = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      dueDate: formData.get('date') as string,
    });
    (e.target as HTMLFormElement).reset();
  };

  const upcoming = vaccines.filter(v => !v.completedDate).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const completed = vaccines.filter(v => v.completedDate).sort((a, b) => (b.completedDate || '').localeCompare(a.completedDate || ''));

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Health & Vaccinations</h1>
          <p className="text-slate-500 font-medium">Keep track of essential immunizations and schedules.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <AlertCircle className="text-red-500" size={24} />
                Upcoming Schedule
            </h2>
            <div className="space-y-4">
              {upcoming.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Plus className="mx-auto mb-2 opacity-20" size={48} />
                  <p>All vaccinations up to date!</p>
                </div>
              ) : (
                upcoming.map(v => (
                  <div key={v.id} className="flex items-center gap-4 p-5 bg-slate-50/50 rounded-2xl border border-slate-100 group">
                    <button onClick={() => onToggle(v.id)} className="text-slate-300 hover:text-purple-600 transition-colors">
                      <Circle size={24} />
                    </button>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-800">{v.name}</h4>
                      <p className="text-sm text-slate-500">Due: {new Date(v.dueDate).toLocaleDateString()}</p>
                    </div>
                    <div className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-500">
                      Pending
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <CheckCircle2 className="text-emerald-500" size={24} />
                Completed
            </h2>
            <div className="space-y-4">
              {completed.length === 0 ? (
                <p className="text-slate-400 text-center py-8">None completed yet.</p>
              ) : (
                completed.map(v => (
                  <div key={v.id} className="flex items-center gap-4 p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                    <div className="text-emerald-500">
                      <CheckCircle2 size={24} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-800 line-through opacity-50">{v.name}</h4>
                      <p className="text-sm text-emerald-600">Completed on: {new Date(v.completedDate!).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Add Reminder</h2>
            <form onSubmit={handleAddDefault} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vaccine Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="e.g. Hepatitis B, MMR"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Due Date</label>
                <input 
                  type="date" 
                  name="date" 
                  required 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500" 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-200 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Schedule Vaccine
              </button>
            </form>
            <div className="mt-8 p-6 bg-slate-50 rounded-2xl">
                <p className="text-xs text-slate-500 font-medium leading-relaxed italic">
                    Tip: Most pediatricians follow a standard schedule at 2, 4, 6, 12, and 18 months. Consult your doctor for specific advice.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VaccinationTracker;
