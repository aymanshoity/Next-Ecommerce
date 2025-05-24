import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = {
  is_authenticated: boolean
  [key: string]: any // allows dynamic additional user properties
}

type Store = {
  user: User
  updateUser: (newUser: Partial<User>) => void
  removeUser: () => void
}

export const ecommerce = create<Store>()(
  persist(
    (set) => ({
      user: { is_authenticated: false },
      updateUser: (newUser) =>
        set((state) => ({
          user: { ...state.user, ...newUser, is_authenticated: true },
        })),
      removeUser: () => set({ user: { is_authenticated: false } }),
    }),
    {
      name: 'ecommerce-storage',
    }
  )
)
