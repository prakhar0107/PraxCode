
import React, { useState } from 'react';
import { WakeupAlarm, Recipient, AppData } from '../types';
import { 
  X, Plus, Bell, Trash2, MessageCircle, Smartphone, Globe, 
  CheckCircle2, Users, Clock, AlertTriangle, ShieldCheck 
} from 'lucide-react';

interface Props {
  data: AppData;
  onClose: () => void;
  onUpdateAlarms: (alarms: WakeupAlarm[]) => void;
  onUpdateRecipients: (recipients: Recipient[]) => void;
}

const AlarmManager: React.FC<Props> = ({ data, onClose, onUpdateAlarms, onUpdateRecipients }) => {
  const [activeTab, setActiveTab] = useState<'alarms' | 'recipients'>('alarms');

  const addAlarm = () => {
    const newAlarm: WakeupAlarm = {
      id: Math.random().toString(36).substr(2, 9),
      time: '08:00',
      isActive: true,
      recipients: data.recipients.map(r => r.id),
      label: 'Wake up ' + data.profile.name
    };
    onUpdateAlarms([...data.alarms, newAlarm]);
  };

  const deleteAlarm = (id: string) => {
    onUpdateAlarms(data.alarms.filter(a => a.id !== id));
  };

  const toggleAlarm = (id: string) => {
    onUpdateAlarms(data.alarms.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
  };

  const updateAlarmTime = (id: string, time: string) => {
    onUpdateAlarms(data.alarms.map(a => a.id === id ? { ...a, time } : a));
  };

  const addRecipient = () => {
    const newRecipient: Recipient = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'New Contact',
      phone: '',
      channels: ['sms']
    };
    onUpdateRecipients([...data.recipients, newRecipient]);
  };

  const updateRecipient = (id: string, fields: Partial<Recipient>) => {
    onUpdateRecipients(data.recipients.map(r => r.id === id ? { ...r, ...fields } : r));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                <Bell size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">Wakeup Alarms</h2>
              <p className="text-amber-100 text-sm font-medium">Broadcast alerts to all caregivers.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex border-b border-slate-100 shrink-0">
          <button 
            onClick={() => setActiveTab('alarms')}
            className={`flex-1 py-4 text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${activeTab === 'alarms' ? 'text-amber-600 bg-amber-50' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <Clock size={18} /> Alarms
          </button>
          <button 
            onClick={() => setActiveTab('recipients')}
            className={`flex-1 py-4 text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${activeTab === 'recipients' ? 'text-amber-600 bg-amber-50' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            <Users size={18} /> Recipients
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6">
          {activeTab === 'alarms' ? (
            <div className="space-y-4">
              {data.alarms.map(alarm => (
                <div key={alarm.id} className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex items-center gap-6 group hover:border-amber-200 transition-all">
                  <input 
                    type="time" 
                    value={alarm.time}
                    onChange={(e) => updateAlarmTime(alarm.id, e.target.value)}
                    className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-xl font-black text-slate-700 outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <div className="flex-grow">
                    <input 
                      className="bg-transparent border-none p-0 text-sm font-bold text-slate-600 focus:ring-0 w-full"
                      value={alarm.label}
                      onChange={(e) => {
                        const next = data.alarms.map(a => a.id === alarm.id ? {...a, label: e.target.value} : a);
                        onUpdateAlarms(next);
                      }}
                    />
                    <div className="flex items-center gap-2 mt-1">
                        <CheckCircle2 size={12} className="text-emerald-500" />
                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{alarm.recipients.length} recipients synced</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleAlarm(alarm.id)}
                      className={`w-14 h-8 rounded-full p-1 transition-all ${alarm.isActive ? 'bg-amber-500' : 'bg-slate-300'}`}
                    >
                      <div className={`w-6 h-6 bg-white rounded-full transition-all ${alarm.isActive ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                    <button onClick={() => deleteAlarm(alarm.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
              <button 
                onClick={addAlarm}
                className="w-full py-4 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-bold flex items-center justify-center gap-2 hover:border-amber-300 hover:text-amber-500 transition-all"
              >
                <Plus size={20} /> Add New Wakeup Alarm
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3 text-emerald-700">
                <ShieldCheck size={20} />
                <p className="text-xs font-medium">Notification channels are verified with WhatsApp & Google SMS API.</p>
              </div>
              {data.recipients.map(r => (
                <div key={r.id} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
                  <div className="flex justify-between gap-4">
                    <input 
                      placeholder="Contact Name"
                      className="flex-grow p-2 text-lg font-bold text-slate-800 border-none bg-slate-50 rounded-xl"
                      value={r.name}
                      onChange={(e) => updateRecipient(r.id, { name: e.target.value })}
                    />
                    <input 
                      placeholder="Phone Number"
                      className="p-2 text-sm text-slate-500 border-none bg-slate-50 rounded-xl"
                      value={r.phone}
                      onChange={(e) => updateRecipient(r.id, { phone: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    {(['whatsapp', 'sms', 'google'] as const).map(channel => (
                      <button
                        key={channel}
                        onClick={() => {
                          const next = r.channels.includes(channel) 
                            ? r.channels.filter(c => c !== channel)
                            : [...r.channels, channel];
                          updateRecipient(r.id, { channels: next });
                        }}
                        className={`flex-1 py-3 rounded-2xl flex flex-col items-center gap-1 border transition-all ${
                          r.channels.includes(channel) 
                            ? 'bg-amber-50 border-amber-200 text-amber-600' 
                            : 'bg-slate-50 border-slate-100 text-slate-400'
                        }`}
                      >
                        {channel === 'whatsapp' && <MessageCircle size={18} />}
                        {channel === 'sms' && <Smartphone size={18} />}
                        {channel === 'google' && <Globe size={18} />}
                        <span className="text-[9px] uppercase font-black">{channel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button 
                onClick={addRecipient}
                className="w-full py-4 bg-slate-900 text-white rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl"
              >
                <Plus size={20} /> Register Caregiver
              </button>
            </div>
          )}
        </div>

        <div className="p-8 border-t border-slate-100 shrink-0 bg-slate-50/50 flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                <AlertTriangle size={20} />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                Alarms will broadcast to all registered channels simultaneously. Ensure "Google Notifications" are enabled in your device settings for real-time delivery.
            </p>
        </div>
      </div>
    </div>
  );
};

export default AlarmManager;
