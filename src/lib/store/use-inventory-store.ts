import { create } from 'zustand'

interface UserProfile {
  id: string
  full_name: string
  role: 'manager' | 'staff'
  avatar_url?: string
}

interface InventoryState {
  profile: UserProfile | null
  setProfile: (profile: UserProfile | null) => void
  isLoading: boolean
  setIsLoading: (isLoading: boolean) => void
}

export const useInventoryStore = create<InventoryState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),
}))
