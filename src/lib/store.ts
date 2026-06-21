
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface APK {
  id: string;
  name: string;
  filename: string;
  version: string;
  description: string;
  features: string;
  category: string;
  imageUrl: string;
  downloadUrl: string;
  uploadDate: string;
}

export interface User {
  id: string;
  email: string;
  status: 'active' | 'blocked' | 'banned';
  lastSeen: string;
}

export interface Feedback {
  id: string;
  email: string;
  message: string;
  date: string;
}

interface AppState {
  apks: APK[];
  users: User[];
  feedbacks: Feedback[];
  addAPK: (apk: APK) => void;
  updateUserStatus: (email: string, status: 'active' | 'blocked' | 'banned') => void;
  addFeedback: (fb: Feedback) => void;
  addUser: (email: string) => void;
}

// In a real app, this would be a database. 
// For this prototype, we use local storage persistence.
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      apks: [
        {
          id: '1',
          name: 'PhotoEditor Pro',
          filename: 'photo_editor_mod_v2.apk',
          version: '2.0.1',
          description: 'A powerful photo editor with all premium features unlocked.',
          features: '- No Ads\n- All filters unlocked\n- High-res export',
          category: 'Tools',
          imageUrl: 'https://picsum.photos/seed/photo1/400/300',
          downloadUrl: '#',
          uploadDate: new Date().toISOString()
        }
      ],
      users: [
        { id: '1', email: 'riponprime42@gmail.com', status: 'active', lastSeen: new Date().toISOString() }
      ],
      feedbacks: [],
      addAPK: (apk) => set((state) => ({ apks: [apk, ...state.apks] })),
      updateUserStatus: (email, status) => set((state) => ({
        users: state.users.map(u => u.email === email ? { ...u, status } : u)
      })),
      addFeedback: (fb) => set((state) => ({ feedbacks: [fb, ...state.feedbacks] })),
      addUser: (email) => set((state) => {
        if (state.users.find(u => u.email === email)) return state;
        return {
          users: [...state.users, { 
            id: Math.random().toString(36).substr(2, 9), 
            email, 
            status: 'active', 
            lastSeen: new Date().toISOString() 
          }]
        };
      }),
    }),
    { name: 'vaultmod-storage' }
  )
);
