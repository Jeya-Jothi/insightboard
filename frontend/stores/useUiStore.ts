import { create } from "zustand";

type DateRange = "7d" | "30d" | "90d";

type UiState = {
  sidebarOpen: boolean;
  dateRange: DateRange;
  toggleSidebar: () => void;
  setDateRange: (range: DateRange) => void;
};

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  dateRange: "30d",
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setDateRange: (dateRange) => set({ dateRange }),
}));
