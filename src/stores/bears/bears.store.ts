import { create } from 'zustand'
import { persist } from 'zustand/middleware';

interface Bear {
    id: number;
    name: string;
}

interface BearState {
    blackBears: number;
    polarBears: number;
    pandaBears: number;

    bears: Bear[];

    totalBears: () => number;

    increaseBlackBears: (by: number) => void;
    increasePolarBears: (by: number) => void;
    increasePandaBears: (by: number) => void;


    doNothing: () => void;
    addBerar: () => void;
    clearBears: () => void;
}

export const useBearStore = create<BearState>()(

    persist(
        (set, get) => ({
            blackBears: 10,
            polarBears: 5,
            pandaBears: 1,

            bears: [
                { id: 1, name: 'Baloo' },
                { id: 2, name: 'Winnie the Pooh' },
                { id: 3, name: 'Yogi Bear' },
            ],

            totalBears() {
                return get().blackBears + get().polarBears + get().pandaBears + get().bears.length;
            },

            increaseBlackBears: (by: number) => set((state) => ({ blackBears: state.blackBears + by })),
            increasePolarBears: (by: number) => set((state) => ({ polarBears: state.polarBears + by })),
            increasePandaBears: (by: number) => set((state) => ({ pandaBears: state.pandaBears + by })),


            doNothing: () => set((state) => ({ bears: [...state.bears] })),
            addBerar: () => set((state) => {
                const newId = state.bears.length > 0 ? state.bears[state.bears.length - 1].id + 1 : 1;
                const newBear: Bear = { id: newId, name: `Bear ${newId}` };
                return { bears: [...state.bears, newBear] };
            }),
            clearBears: () => set({ bears: [] }),
        }),

        { name: 'bears-storage' }
    )
);
