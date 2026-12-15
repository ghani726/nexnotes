import { create } from "zustand";
import type { IUser } from "@packages/types/auth";

interface DataStore {
    user: IUser | null;
    setUser: (value: IUser | null) => void;
    logout: () => void;
}
const useDataStore = create<DataStore>((set) => ({
    user: null,
    setUser: (user) => set({ user }),
    logout: () => set({ user: null }),
}));

export default useDataStore;
