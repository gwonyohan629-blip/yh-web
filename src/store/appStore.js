import { create } from 'zustand';
export const useAppStore = create((set) => ({
    files: [],
    animations: [],
    language: (localStorage.getItem('yh_language') || 'en'),
    addFile: (file) => set((state) => ({ files: [...state.files, file] })),
    removeFile: (id) => set((state) => ({ files: state.files.filter((f) => f.id !== id) })),
    addAnimation: (animation) => set((state) => ({ animations: [...state.animations, animation] })),
    updateAnimation: (id, updates) => set((state) => ({
        animations: state.animations.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),
    removeAnimation: (id) => set((state) => ({ animations: state.animations.filter((a) => a.id !== id) })),
    setLanguage: (lang) => {
        localStorage.setItem('yh_language', lang);
        set({ language: lang });
    },
}));
