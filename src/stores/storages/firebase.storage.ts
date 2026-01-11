import { createJSONStorage, StateStorage } from "zustand/middleware";

const firebaseUrl = import.meta.env.VITE_FIREBASE_URL;

const storageApi: StateStorage = {

    getItem: async function (name: string): Promise<string | null> {
        try {
            const data = await fetch(`${firebaseUrl}/${name}.json`).then(res => res.json());
            console.log('getItem', { name, data });
            return JSON.stringify(data);
        } catch (error) {
            throw new Error('Error fetching data from Firebase: ' + error);
        }
    },
    setItem: async function (name: string, value: string): Promise<void> {
        try {
            const data = await fetch(`${firebaseUrl}/${name}.json`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: value,
            });
            console.log('setItem', { name, value, data });
        } catch (error) {
            throw new Error('Error setting data to Firebase: ' + error);
        }
    },
    removeItem: function (name: string): void {
        sessionStorage.removeItem(name);
    }
}

export const fireBaseStorage = createJSONStorage(() => storageApi);