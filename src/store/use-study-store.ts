import { create } from "zustand";

interface StudyStore {
  currentDocumentId: string | null;
  setCurrentDocumentId: (id: string | null) => void;
}

export const useStudyStore = create<StudyStore>((set) => ({
  currentDocumentId: null,
  setCurrentDocumentId: (id) => set({ currentDocumentId: id }),
}));
