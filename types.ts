
export type ActivityType = 'feeding' | 'sleep' | 'diaper' | 'cry' | 'milestone' | 'weight';

export interface Recipient {
  id: string;
  name: string;
  phone: string;
  channels: ('whatsapp' | 'sms' | 'google')[];
}

export interface WakeupAlarm {
  id: string;
  time: string; // HH:mm format
  isActive: boolean;
  recipients: string[]; // IDs of Recipient
  label: string;
}

export interface ParentDemographics {
  name: string;
  role: 'father' | 'mother';
  workStatus: 'working' | 'homemaker';
  workStartTime?: string;
  workEndTime?: string;
  dailyHoursWithChild: number;
}

export interface LocationInfo {
  country: string;
  state: string;
  district: string;
  zipcode: string;
}

export interface WeightLog {
  id: string;
  date: string;
  weight: number; // in kg
}

export interface BabyProfile {
  name: string;
  dob: string;
  timeOfBirth: string;
  birthWeight: number; // in kg
  region: LocationInfo;
  consultingHospital: string;
  consultingDoctor: string;
}

export interface BaseActivity {
  id: string;
  timestamp: string;
  type: ActivityType;
  notes?: string;
}

export interface FeedingActivity extends BaseActivity {
  type: 'feeding';
  feedingType: 'breast' | 'formula' | 'pumped';
  volume?: number;
  duration?: number;
  side?: string;
  reminderSet?: boolean;
}

export interface SleepActivity extends BaseActivity {
  type: 'sleep';
  endTime: string;
  durationMinutes: number;
}

export interface DiaperActivity extends BaseActivity {
  type: 'diaper';
  diaperType: 'wet' | 'dirty' | 'both' | 'dry';
}

export interface CryActivity extends BaseActivity {
  type: 'cry';
}

export interface WeightActivity extends BaseActivity {
  type: 'weight';
  weight: number;
}

export type Activity = FeedingActivity | SleepActivity | DiaperActivity | CryActivity | WeightActivity;

export interface MedicalDocument {
  id: string;
  name: string;
  uploadDate: string;
  fileType: string;
  dataUrl: string;
}

export interface Vaccine {
  id: string;
  name: string;
  dueDate: string;
  completedDate?: string;
}

export interface AppData {
  profile: BabyProfile;
  parents: {
    father: ParentDemographics;
    mother: ParentDemographics;
  };
  activities: Activity[];
  vaccines: Vaccine[];
  documents: MedicalDocument[];
  recipients: Recipient[];
  alarms: WakeupAlarm[];
  settings: {
    googleCalendarSync: boolean;
    smartWatchSync: boolean;
  };
}

export interface TimerState {
  isRunning: boolean;
  startTime: number | null;
  elapsedSeconds: number;
  alarmAtSeconds: number | null;
}
