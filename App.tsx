
import React, { useState, useEffect } from 'react';
import { 
  Baby, Activity as ActivityIcon, Bell, BarChart3, FileText, 
  Plus, Calendar, Sparkles, User, Timer, HeartPulse, AlarmClock
} from 'lucide-react';
import { AppData, TimerState, WakeupAlarm, Recipient } from './types';
import ActivityLogger from './components/ActivityLogger';
import Dashboard from './components/Dashboard';
import DocumentManager from './components/DocumentManager';
import VaccinationTracker from './components/VaccinationTracker';
import Reports from './components/Reports';
import ProfileView from './components/ProfileView';
import AlarmManager from './components/AlarmManager';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'logs' | 'reports' | 'docs' | 'vaccines' | 'profile'>('dashboard');
  const [showAlarmModal, setShowAlarmModal] = useState(false);

  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem('baby_buddy_pro_v4');
    return saved ? JSON.parse(saved) : {
      profile: {
        name: 'Newborn',
        dob: new Date().toISOString().split('T')[0],
        timeOfBirth: '12:00',
        birthWeight: 3.5,
        region: { country: '', state: '', district: '', zipcode: '' },
        consultingHospital: '',
        consultingDoctor: ''
      },
      parents: {
        father: { name: '', role: 'father', workStatus: 'working', dailyHoursWithChild: 4 },
        mother: { name: '', role: 'mother', workStatus: 'working', dailyHoursWithChild: 6 }
      },
      activities: [],
      vaccines: [],
      documents: [],
      recipients: [
        { id: '1', name: 'Mom', phone: '555-0101', channels: ['whatsapp', 'google'] },
        { id: '2', name: 'Dad', phone: '555-0102', channels: ['sms'] }
      ],
      alarms: [],
      settings: { googleCalendarSync: false, smartWatchSync: true }
    };
  });

  const [timer, setTimer] = useState<TimerState>({
    isRunning: false,
    startTime: null,
    elapsedSeconds: 0,
    alarmAtSeconds: null
  });

  useEffect(() => {
    localStorage.setItem('baby_buddy_pro_v4', JSON.stringify(data));
  }, [data]);

  // Persistent alarm checker
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      data.alarms.forEach(alarm => {
        if (alarm.isActive && alarm.time === currentTime) {
          triggerWakeupAlarm(alarm);
        }
      });
    }, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [data.alarms]);

  const triggerWakeupAlarm = (alarm: WakeupAlarm) => {
    const lastTrigger = localStorage.getItem(`alarm_trigger_${alarm.id}`);
    const today = new Date().toDateString();
    if (lastTrigger === today) return;

    localStorage.setItem(`alarm_trigger_${alarm.id}`, today);

    if (Notification.permission === 'granted') {
      new Notification(`Wake up ${data.profile.name}!`, {
        body: `Alarm "${alarm.label}" is active. Notifications sent to recipients.`,
        icon: 'https://cdn-icons-png.flaticon.com/512/3209/3209124.png'
      });
    }

    if ("vibrate" in navigator) navigator.vibrate([500, 200, 500, 200, 500]);

    alarm.recipients.forEach(rid => {
      const recipient = data.recipients.find(r => r.id === rid);
      if (recipient) {
        recipient.channels.forEach(channel => {
          console.log(`[ALARM SYSTEM] Sending ${channel} to ${recipient.name} at ${recipient.phone}: Wake up time for ${data.profile.name}!`);
        });
      }
    });
  };

  const updateProfile = (profile: AppData['profile']) => setData(p => ({ ...p, profile }));
  const updateParents = (parents: AppData['parents']) => setData(p => ({ ...p, parents }));
  const updateAlarms = (alarms: WakeupAlarm[]) => setData(p => ({ ...p, alarms }));
  const updateRecipients = (recipients: Recipient[]) => setData(p => ({ ...p, recipients }));

  const addActivity = (activity: any) => setData(p => ({ ...p, activities: [activity, ...p.activities] }));

  const NavItem = ({ id, icon: Icon, label }: { id: typeof activeTab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex flex-col items-center justify-center py-2 px-4 transition-colors ${
        activeTab === id ? 'text-purple-600 font-semibold' : 'text-slate-500 hover:text-purple-400'
      }`}
    >
      <Icon size={24} />
      <span className="text-[10px] uppercase mt-1 tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-20 md:pb-0 md:pl-20">
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 flex justify-around md:flex-col md:h-full md:w-20 md:border-r md:border-t-0 md:justify-center md:gap-8">
        <NavItem id="dashboard" icon={Baby} label="Home" />
        <NavItem id="logs" icon={ActivityIcon} label="Logs" />
        <NavItem id="reports" icon={BarChart3} label="Data" />
        <NavItem id="docs" icon={FileText} label="Docs" />
        <NavItem id="vaccines" icon={HeartPulse} label="Health" />
        <NavItem id="profile" icon={User} label="Profile" />
      </nav>

      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-200">
            <Baby size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Baby Buddy <span className="text-purple-600 font-heading">Pro</span></h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAlarmModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-full border border-amber-100 font-bold text-xs hover:bg-amber-100 transition-all"
          >
            <AlarmClock size={16} />
            {data.alarms.filter(a => a.isActive).length} Active
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600">
            <Bell size={20} />
          </button>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full">
        {activeTab === 'dashboard' && <Dashboard data={data} timer={timer} onNavigate={setActiveTab} onAddActivity={addActivity} onToggleSync={() => {}} />}
        {activeTab === 'profile' && <ProfileView data={data} onUpdateProfile={updateProfile} onUpdateParents={updateParents} />}
        {activeTab === 'logs' && <ActivityLogger onAdd={addActivity} timer={timer} setTimer={setTimer} syncEnabled={data.settings.googleCalendarSync} />}
        {activeTab === 'reports' && <Reports data={data} />}
        {activeTab === 'docs' && <DocumentManager documents={data.documents} onAdd={() => {}} onDelete={() => {}} />}
        {activeTab === 'vaccines' && <VaccinationTracker vaccines={data.vaccines} onAdd={() => {}} onToggle={() => {}} />}
      </main>

      <button 
        onClick={() => setShowAlarmModal(true)}
        className="fixed right-6 bottom-24 md:bottom-6 z-[60] w-14 h-14 bg-amber-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce-slow"
        title="Wakeup Alarms"
      >
        <AlarmClock size={28} />
      </button>

      {showAlarmModal && (
        <AlarmManager 
          data={data}
          onClose={() => setShowAlarmModal(false)}
          onUpdateAlarms={updateAlarms}
          onUpdateRecipients={updateRecipients}
        />
      )}
    </div>
  );
};

export default App;
