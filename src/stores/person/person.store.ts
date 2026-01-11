import { create, type StateCreator } from "zustand";
import { createJSONStorage, StateStorage } from "zustand/middleware";
import { persist } from "zustand/middleware";


interface PersonState {
    firstName: string;
    lastName: string;
    age: number;
}

interface Actions {
    setFirstName: (firstName: string) => void;
    setLastName: (lastName: string) => void;
    setAge: (age: number) => void;
}

const storeAPI: StateCreator<PersonState & Actions> = (set) => ({
    firstName: '',
    lastName: '',
    age: 29,

    setFirstName: (firstName: string) => set(store => ({ firstName })),
    setLastName: (lastName: string) => set(store => ({ lastName })),
    setAge: (age: number) => set(store => ({ age })),
});

const sessionStorage: StateStorage = {

    getItem: function (name: string): string | null | Promise<string | null> {
        console.log(name);
        return null
    },
    setItem: function (name: string, value: string): void | Promise<void> {
        console.log('setItem', { name, value });

    },
    removeItem: function (name: string): void | Promise<void> {
        console.log('removeItem', name);
    }
}

export const usePersonStore = create<PersonState & Actions>()(

    persist(
        storeAPI,
        {
            name: 'person-store',
            storage: createJSONStorage(() => sessionStorage),
            // partialize: (state) => ({ age: state.age }),
            partialize: (state) =>
                Object.fromEntries(
                    Object.entries(state).filter(([key]) => !['age'].includes(key)),
                ),
        },

    ),

);