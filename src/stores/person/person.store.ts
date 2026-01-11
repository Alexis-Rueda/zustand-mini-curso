import { create, type StateCreator } from "zustand";
import { persist } from "zustand/middleware";
// import { customSessionStorage } from "../storages/session.storage";
import { fireBaseStorage } from "../storages/firebase.storage";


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
    age: 0,

    setFirstName: (firstName: string) => set(store => ({ firstName })),
    setLastName: (lastName: string) => set(store => ({ lastName })),
    setAge: (age: number) => set(store => ({ age })),
});

export const usePersonStore = create<PersonState & Actions>()(

    persist(
        storeAPI,
        {
            name: 'person-store',
            // storage: customSessionStorage,
            storage: fireBaseStorage,
            // partialize: (state) => ({ age: state.age }),
            partialize: (state) =>
                Object.fromEntries(
                    Object.entries(state).filter(([key]) => !['age'].includes(key)),
                ),
        },

    ),

);