import { EmergencyContact } from '../types';

const CONTACTS_KEY = 'nv_emergency_contacts';
const SETUP_COMPLETE_KEY = 'nv_setup_complete';

export const saveContacts = (contacts: EmergencyContact[]) => {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
};

export const getContacts = (): EmergencyContact[] => {
  const stored = localStorage.getItem(CONTACTS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const setSetupComplete = (complete: boolean) => {
  localStorage.setItem(SETUP_COMPLETE_KEY, JSON.stringify(complete));
};

export const isSetupComplete = (): boolean => {
  const stored = localStorage.getItem(SETUP_COMPLETE_KEY);
  return stored ? JSON.parse(stored) : false;
};

export const DEFAULT_EMERGENCY_SERVICES: EmergencyContact[] = [
  { id: '112', name: '112 India Emergency', relation: 'National Service', phone: '112', priority: 1, isCustom: false },
  { id: '1091', name: 'Women Helpline', relation: 'Helpline', phone: '1091', priority: 1, isCustom: false },
  { id: 'police-local', name: 'Colaba Police Station', relation: 'Local Authorities', phone: '022-22852323', priority: 2, isCustom: false },
];

const USER_NAME_KEY = 'nv_user_name';

export const saveUserName = (name: string) => {
  localStorage.setItem(USER_NAME_KEY, name);
};

export const getUserName = (): string => {
  return localStorage.getItem(USER_NAME_KEY) || 'Rishika Shrivastava';
};
