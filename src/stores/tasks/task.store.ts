import { create, StateCreator } from "zustand";
import type { Task, TaskStatus } from "../../interfaces";
import { devtools } from "zustand/middleware";

interface TaskState {

    draggingTaskId?: string;
    tasks: Record<string, Task>;

    getTaskByStatus: (status: TaskStatus) => Task[];

    setDraggingTaskId: (taskId: string) => void;
    removeDraggingTaskId: () => void;

}

type State = StateCreator<TaskState, [['zustand/devtools', never]]>;

const storeApi: State = (set, get) => ({

    draggingTaskId: undefined,

    tasks: {
        'ABC-1': { id: 'ABC-1', title: 'Initial Task 1', status: 'open' },
        'ABC-2': { id: 'ABC-2', title: 'Initial Task 2', status: 'in-progress' },
        'ABC-3': { id: 'ABC-3', title: 'Initial Task 3', status: 'open' },
        'ABC-4': { id: 'ABC-4', title: 'Initial Task 4', status: 'open' },
    },

    getTaskByStatus: (status: TaskStatus) => {
        const tasks = get().tasks;
        return Object.values(tasks).filter(task => task.status === status);
    },

    setDraggingTaskId: (taskId: string) => {
        set({ draggingTaskId: taskId });
    },

    removeDraggingTaskId: () => {
        set({ draggingTaskId: undefined });
    }
});

export const useTaskStore = create<TaskState>()(

    devtools(
        storeApi
    )

);