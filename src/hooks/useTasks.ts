import { DragEvent, useState } from 'react';
import Swal from 'sweetalert2';

import { useTaskStore } from '../stores';
import { TaskStatus } from '../interfaces';
import { useShallow } from 'zustand/shallow';


interface Options {
    status: TaskStatus;
}

export const useTasks = ({ status }: Options) => {

    const isDragging = useTaskStore(useShallow(state => !!state.draggingTaskId));
    const onTaskDrop = useTaskStore(useShallow(state => state.onTaskDrop));
    const addTask = useTaskStore(useShallow(state => state.addTask));

    const [onDragOver, setOnDragOver] = useState(false);

    const handleAddTask = async () => {

        const { isConfirmed, value } = await Swal.fire({
            title: 'Nueva tarea',
            input: 'text',
            inputLabel: 'Nombre de la tarea',
            inputPlaceholder: 'Ingrese el nombre de la tarea',
            showCancelButton: true,
            inputValidator: (value) => {
                if (!value) {
                    return 'Debe de ingresar un nombre para la tarea';
                }
            }
        });

        if (!isConfirmed) return;
        addTask(value, status);
    };


    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(false);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setOnDragOver(false);
        onTaskDrop(status);
    };

    return {
        // Properties
        isDragging,

        // Methods
        onDragOver,
        handleAddTask,
        handleDragOver,
        handleDragLeave,
        handleDrop,
    };
};