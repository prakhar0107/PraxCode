
import React, { useState } from 'react';
import { AppData, ParentDemographics } from '../types';
import { countries, regionData } from '../services/locationData';
import { User, Briefcase, MapPin, Hospital, Clock, Save, Baby, Scale } from 'lucide-react';

interface Props {
  data: AppData;
  onUpdateProfile: (p: AppData['profile']) => void;
  onUpdateParents: (p: AppData['parents']) => void;
}

const ProfileView: React.FC<Props> = ({ data, onUpdateProfile, onUpdateParents }) => {
  const [profile, setProfile] = useState(data.profile);
  const [parents, setParents] = useState(data.parents);
  const [isSaved, setIsSaved] = useState(false);

  const states = profile.region.country ? regionData[profile.region.country]?.states || [] : [];
  const districts = profile.region.state ? regionData[profile.region.country]?.districts[profile.region.state] || [] : [];

  const handleSave = () => {
    onUpdateProfile(profile);
    onUpdateParents(parents);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const ParentForm = ({ role, p, onChange }: { role: string, p: ParentDemographics, onChange: (val: ParentDemographics) => void }) => (
    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <User size={18} className="text-purple-600" />
        <h4 className="font-bold text-slate-800 capitalize">{role}'s Details</h4>
      </div>
      <input 
        placeholder="Full Name"
        className="w-full p-3 rounded-xl border border-slate-200"
        value={p.name}
        onChange={e => onChange({...p, name: e.target.value})}
      />
      <div className="grid grid-cols-2 gap-4">
        <select 
          className="p-3 rounded-xl border border-slate-200"
          value={p.workStatus}
          onChange={e => onChange({...p, workStatus: e.target.value as any})}
        >
          <option value="working">Working</option>
          <option value="homemaker">Homemaker</option>
        </select>
        <input 
          type="number"
          placeholder="Daily hours with child"
          className="p-3 rounded-xl border border-slate-200"
          value={p.dailyHoursWithChild}
          onChange={e => onChange({...p, dailyHoursWithChild: Number(e.target.value)})}
        />
      </div>
      {p.workStatus === 'working' && (
        <div className="grid grid-cols-2 gap-4">
          <input type="time" label="Work Start" value={p.workStartTime} onChange={e => onChange({...p, workStartTime: e.target.value})} className="p-3 rounded-xl border border-slate-200" />
          <input type="time" label="Work End" value={p.workEndTime} onChange={e => onChange({...p, workEndTime: e.target.value})} className="p-3 rounded-xl border border-slate-200" />
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Family Profile</h1>
          <p className="text-slate-500 font-medium">Personalized settings for AI and healthcare.</p>
        </div>
        <button 
          onClick={handleSave}
          className={`px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all ${isSaved ? 'bg-emerald-500 text-white' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
        >
          <Save size={18} />
          {isSaved ? 'Profile Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-purple-100 text-purple-600 rounded-xl"><Baby size={20}/></div>
            <h3 className="text-xl font-bold">Baby's Information</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Baby Name</label>
              <input placeholder="Baby Name" className="w-full p-3 rounded-xl border border-slate-200" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Birth Date</label>
              <input type="date" className="w-full p-3 rounded-xl border border-slate-200" value={profile.dob} onChange={e => setProfile({...profile, dob: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Time of Birth</label>
              <input type="time" className="p-3 w-full rounded-xl border border-slate-200" value={profile.timeOfBirth} onChange={e => setProfile({...profile, timeOfBirth: e.target.value})} />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Birth Weight (kg)</label>
              <input type="number" step="0.01" className="p-3 w-full rounded-xl border border-slate-200 font-bold" value={profile.birthWeight} onChange={e => setProfile({...profile, birthWeight: Number(e.target.value)})} />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 space-y-4">
            <div className="flex items-center gap-2"><MapPin size={18} className="text-slate-400" /> <span className="font-bold text-sm">Region of Birth</span></div>
            <div className="grid grid-cols-2 gap-4">
              <select className="p-3 rounded-xl border border-slate-200" value={profile.region.country} onChange={e => setProfile({...profile, region: {...profile.region, country: e.target.value, state: '', district: ''}})}>
                <option value="">Select Country</option>
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select className="p-3 rounded-xl border border-slate-200" value={profile.region.state} onChange={e => setProfile({...profile, region: {...profile.region, state: e.target.value, district: ''}})}>
                <option value="">Select State</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <select className="p-3 rounded-xl border border-slate-200" value={profile.region.district} onChange={e => setProfile({...profile, region: {...profile.region, district: e.target.value}})}>
                <option value="">Select District</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <input placeholder="Zipcode" className="p-3 rounded-xl border border-slate-200" value={profile.region.zipcode} onChange={e => setProfile({...profile, region: {...profile.region, zipcode: e.target.value}})} />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 space-y-4">
            <div className="flex items-center gap-2"><Hospital size={18} className="text-slate-400" /> <span className="font-bold text-sm">Medical Context</span></div>
            <input placeholder="Consulting Hospital" className="w-full p-3 rounded-xl border border-slate-200" value={profile.consultingHospital} onChange={e => setProfile({...profile, consultingHospital: e.target.value})} />
            <input placeholder="Primary Pediatrician" className="w-full p-3 rounded-xl border border-slate-200" value={profile.consultingDoctor} onChange={e => setProfile({...profile, consultingDoctor: e.target.value})} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl"><Briefcase size={20}/></div>
            <h3 className="text-xl font-bold">Parents' Profile</h3>
          </div>
          <ParentForm role="father" p={parents.father} onChange={v => setParents({...parents, father: v})} />
          <ParentForm role="mother" p={parents.mother} onChange={v => setParents({...parents, mother: v})} />
          
          <div className="p-6 bg-purple-50 rounded-2xl border border-purple-100 flex items-start gap-4">
            <Clock size={24} className="text-purple-600 shrink-0" />
            <p className="text-xs text-purple-700 leading-relaxed font-medium">
              We use work schedules and proximity hours to suggest the best times for care handover and routine adjustments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
