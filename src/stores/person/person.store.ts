import { create, type StateCreator } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { customSessionStorage } from "../storages/session.storage";
import { useWeddingBoundStore } from "../wedding";
// import { fireBaseStorage } from "../storages/firebase.storage";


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

type State = StateCreator<PersonState & Actions, [['zustand/devtools', never]]>;

const storeAPI: State = (set) => ({
    firstName: '',
    lastName: '',
    age: 0,

    setFirstName: (firstName: string) => set(({ firstName }), false, 'setFirstName'),
    setLastName: (lastName: string) => set(({ lastName }), false, 'setLastName'),
    setAge: (age: number) => set(({ age }), false, 'setAge'),
});

export const usePersonStore = create<PersonState & Actions>()(

    devtools(
        persist(
            storeAPI,
            {
                name: 'person-store',
                storage: customSessionStorage,
                // storage: fireBaseStorage,
                // partialize: (state) => ({ age: state.age }),
                partialize: (state) =>
                    Object.fromEntries(
                        Object.entries(state).filter(([key]) => !['age'].includes(key)),
                    ),
            },

        ),
    )


);

usePersonStore.subscribe((nextState, /*prevState*/) => {

    const { firstName, lastName } = nextState;

    useWeddingBoundStore.getState().setFirstName(firstName);
    useWeddingBoundStore.getState().setLastName(lastName);

});