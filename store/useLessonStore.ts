import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type LessonState = {
  completedLessonIds: string[];
  markLessonComplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  isUnitComplete: (lessonIds: string[]) => boolean;
  hasHydrated: boolean;
};

export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      // Mock initial data: Spanish units 1 & 2 fully completed
      completedLessonIds: [
        "spanish-unit-1-lesson-1",
        "spanish-unit-1-lesson-2",
        "spanish-unit-2-lesson-1",
        "spanish-unit-2-lesson-2",
      ],
      hasHydrated: false,
      markLessonComplete: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        })),
      isLessonComplete: (lessonId) =>
        get().completedLessonIds.includes(lessonId),
      isUnitComplete: (lessonIds) =>
        lessonIds.length > 0 &&
        lessonIds.every((id) => get().completedLessonIds.includes(id)),
    }),
    {
      name: "lingua-lesson-progress",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ completedLessonIds: state.completedLessonIds }),
      onRehydrateStorage: () => () => {
        useLessonStore.setState({ hasHydrated: true });
      },
    },
  ),
);

if (useLessonStore.persist.hasHydrated()) {
  useLessonStore.setState({ hasHydrated: true });
}
