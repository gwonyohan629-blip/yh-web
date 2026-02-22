import { create } from 'zustand';

export interface FileRecord {
  id: string;
  name: string;
  type: string;
  uploadedAt: string;
}

export interface AnimationRecord {
  id: string;
  fileId: string;
  prompt: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
}

interface AppState {
  files: FileRecord[];
  animations: AnimationRecord[];
  language: 'ko' | 'en' | 'ja' | 'zh';
  addFile: (file: FileRecord) => void;
  removeFile: (id: string) => void;
  addAnimation: (animation: AnimationRecord) => void;
  updateAnimation: (id: string, updates: Partial<AnimationRecord>) => void;
  removeAnimation: (id: string) => void;
  setLanguage: (lang: 'ko' | 'en' | 'ja' | 'zh') => void;
}

export const useAppStore = create<AppState>((set) => ({
  files: [],
  animations: [],
  language: (localStorage.getItem('yh_language') || 'en') as any,
  addFile: (file) => set((state) => ({ files: [...state.files, file] })),
  removeFile: (id) => set((state) => ({ files: state.files.filter((f) => f.id !== id) })),
  addAnimation: (animation) => set((state) => ({ animations: [...state.animations, animation] })),
  updateAnimation: (id, updates) =>
    set((state) => ({
      animations: state.animations.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),
  removeAnimation: (id) => set((state) => ({ animations: state.animations.filter((a) => a.id !== id) })),
  setLanguage: (lang) => {
    localStorage.setItem('yh_language', lang);
    set({ language: lang });
  },
}));
