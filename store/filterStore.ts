import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface FilterState {
  filters: string[]
  addFilter: (tag: string) => void
  removeFilter: (tag: string) => void
  clearFilters: () => void
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      filters: [],
      addFilter: (tag) =>
        set((state) => ({
          filters: state.filters.includes(tag)
            ? state.filters
            : [...state.filters, tag],
        })),
      removeFilter: (tag) =>
        set((state) => ({
          filters: state.filters.filter((f) => f !== tag),
        })),
      clearFilters: () => set({ filters: [] }),
    }),
    {
      name: "job-filters",
      storage: createJSONStorage(() => localStorage),
    }
  )
)
