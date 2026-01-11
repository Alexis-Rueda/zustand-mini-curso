import { createJSONStorage, StateStorage } from "zustand/middleware";

const storageApi: StateStorage = {

    getItem: function (name: string): string | null | Promise<string | null> {
        const data = sessionStorage.getItem(name);
        return data;
    },
    setItem: function (name: string, value: string): void {
        sessionStorage.setItem(name, value);
    },
    removeItem: function (name: string): void {
        sessionStorage.removeItem(name);
    }
}

export const customWeddingStorage = createJSONStorage(() => storageApi, {
    reviver: (key, value) => {
        if (key === "eventDate") {
            if (typeof value !== "string" && typeof value !== "number") return value;

            const date = new Date(value);
            return date;
        }
        return value;
    },

    replacer: (key, value) => {
        if (key === "eventDate" && value instanceof Date) {
            return value.toISOString();
        }
        return value;
    }
});