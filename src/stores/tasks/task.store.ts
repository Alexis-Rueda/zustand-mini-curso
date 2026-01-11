import { create, StateCreator } from "zustand";
import { v4 as uuidv4 } from 'uuid';


import type { Task, TaskStatus } from "../../interfaces";
import { devtools, persist } from "zustand/middleware";
// import { produce } from "immer";
import { immer } from "zustand/middleware/immer";
import { customSessionStorage } from "../storages/session.storage";


interface TaskState {

    draggingTaskId?: string;
    tasks: Record<string, Task>;

    totalTasks: () => number;

    getTaskByStatus: (status: TaskStatus) => Task[];

    setDraggingTaskId: (taskId: string) => void;
    removeDraggingTaskId: () => void;
    changeTaskStatus: (taskId: string, status: TaskStatus) => void;
    onTaskDrop: (status: TaskStatus) => void;
    addTask: (title: string, status: TaskStatus) => void;

}

type State = StateCreator<TaskState, [["zustand/devtools", never], ["zustand/persist", unknown], ["zustand/immer", never]]>;

const storeApi: State = (set, get) => ({

    draggingTaskId: undefined,

    tasks: {
        'ABC-1': { id: 'ABC-1', title: 'Initial Task 1', status: 'open' },
        'ABC-2': { id: 'ABC-2', title: 'Initial Task 2', status: 'in-progress' },
        'ABC-3': { id: 'ABC-3', title: 'Initial Task 3', status: 'open' },
        'ABC-4': { id: 'ABC-4', title: 'Initial Task 4', status: 'open' },
    },

    totalTasks: () => {
        return Object.keys(get().tasks).length;
    },

    getTaskByStatus: (status: TaskStatus) => {
        const tasks = get().tasks;
        return Object.values(tasks).filter(task => task.status === status);
    },

    setDraggingTaskId: (taskId: string) => {
        set({ draggingTaskId: taskId }, false, 'setDragging')
    },

    removeDraggingTaskId: () => {
        set({ draggingTaskId: undefined }, false, 'removeDragging');
    },

    changeTaskStatus: (taskId: string, status: TaskStatus) => {

        const task = { ...get().tasks[taskId] };
        task.status = status;

        set(state => {
            state.tasks[taskId] = {
                ...task,
                // ...state.tasks[taskId],
                // status
            };
        }, false, 'changeTaskStatus');

        // set({
        //     tasks: {
        //         ...tasks,
        //         [taskId]: task
        //     }
        // });
    },

    onTaskDrop: (status: TaskStatus) => {
        const draggingTaskId = get().draggingTaskId;
        if (!draggingTaskId) return;

        get().changeTaskStatus(draggingTaskId, status);
        get().removeDraggingTaskId();
    },

    addTask: (title: string, status: TaskStatus) => {

        const newTask: Task = { id: uuidv4(), title, status };

        // Middleware immer
        set(state => {
            state.tasks[newTask.id] = newTask;
        }, false, 'addTask');

        // Require immer library
        // set(produce((state: TaskState) => {
        //     state.tasks[newTask.id] = newTask;
        // }));

        // Zustand without immer library
        // set(state => ({
        //     tasks: {
        //         ...state.tasks,
        //         [newTask.id]: newTask
        //     }
        // }));
    }
});

export const useTaskStore = create<TaskState>()(

    // devtools(
    //     immer(
    //         persist(
    //             storeApi,
    //             {
    //                 name: 'task-store',
    //                 storage: customSessionStorage,
    //             }
    //         )
    //     )
    // )
    devtools(
        persist(
            immer(
                storeApi,
            ),
            {
                name: 'task-store',
                storage: customSessionStorage,
            }
        )
    )

);