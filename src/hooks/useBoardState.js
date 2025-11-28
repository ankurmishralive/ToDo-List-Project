import { useState, useMemo } from 'react';

/**
 * Custom hook to manage Kanban board state
 * Handles columns, tasks, and CRUD operations
 */
const useBoardState = () => {
    const [columns, setColumns] = useState([
        { id: 'todo', title: 'To Do' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Done' },
    ]);

    const [tasks, setTasks] = useState([]);

    const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

    const taskCount = tasks.length;

    /**
     * Generate unique ID for new tasks
     */
    const generateId = () => {
        return Math.floor(Math.random() * 10001);
    };

    /**
     * Add a new task to a specific column
     */
    const addTask = (columnId, title, description) => {
        const newTask = {
            id: generateId(),
            columnId,
            title,
            description,
        };
        setTasks([...tasks, newTask]);
    };

    /**
     * Delete a task by ID
     */
    const deleteTask = (id) => {
        const newTasks = tasks.filter((task) => task.id !== id);
        setTasks(newTasks);
    };

    /**
     * Clear all tasks from the board
     */
    const clearAllTasks = () => {
        setTasks([]);
    };

    /**
     * Update task's column (for drag and drop)
     */
    const updateTaskColumn = (taskId, newColumnId) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId ? { ...task, columnId: newColumnId } : task
            )
        );
    };

    return {
        columns,
        tasks,
        columnsId,
        taskCount,
        setColumns,
        setTasks,
        addTask,
        deleteTask,
        clearAllTasks,
        updateTaskColumn,
    };
};

export default useBoardState;
