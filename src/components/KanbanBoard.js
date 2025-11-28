import React, { useState, useMemo } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    useSensor,
    useSensors,
    PointerSensor,
    TouchSensor,
    KeyboardSensor,
} from '@dnd-kit/core';
import {
    SortableContext,
    arrayMove,
    sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import { Trash2 } from 'lucide-react';
import Column from './Column';
import TaskCard from './TaskCard';

const KanbanBoard = () => {
    const [columns, setColumns] = useState([
        { id: 'todo', title: 'To Do' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Done' },
    ]);

    const [tasks, setTasks] = useState([]);
    const [activeColumn, setActiveColumn] = useState(null);
    const [activeTask, setActiveTask] = useState(null);

    const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 10,
            },
        }),
        useSensor(TouchSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const addTask = (columnId, title, description) => {
        const newTask = {
            id: generateId(),
            columnId,
            title,
            description,
        };
        setTasks([...tasks, newTask]);
    };

    const deleteTask = (id) => {
        const newTasks = tasks.filter((task) => task.id !== id);
        setTasks(newTasks);
    };

    const clearAllTasks = () => {
        setTasks([]);
    };

    const onDragStart = (event) => {
        if (event.active.data.current?.type === 'Column') {
            setActiveColumn(event.active.data.current.column);
            return;
        }

        if (event.active.data.current?.type === 'Task') {
            setActiveTask(event.active.data.current.task);
            return;
        }
    };

    const onDragEnd = (event) => {
        setActiveColumn(null);
        setActiveTask(null);

        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveAColumn = active.data.current?.type === 'Column';
        if (!isActiveAColumn) return;

        setColumns((columns) => {
            const activeColumnIndex = columns.findIndex((col) => col.id === activeId);
            const overColumnIndex = columns.findIndex((col) => col.id === overId);

            return arrayMove(columns, activeColumnIndex, overColumnIndex);
        });
    };

    const onDragOver = (event) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveATask = active.data.current?.type === 'Task';
        const isOverATask = over.data.current?.type === 'Task';

        if (!isActiveATask) return;

        // Im dropping a Task over another Task
        if (isActiveATask && isOverATask) {
            setTasks((tasks) => {
                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                const overIndex = tasks.findIndex((t) => t.id === overId);

                if (tasks[activeIndex].columnId !== tasks[overIndex].columnId) {
                    tasks[activeIndex].columnId = tasks[overIndex].columnId;
                    return arrayMove(tasks, activeIndex, overIndex - 1);
                }

                return arrayMove(tasks, activeIndex, overIndex);
            });
        }

        const isOverAColumn = over.data.current?.type === 'Column';

        // Im dropping a Task over a column
        if (isActiveATask && isOverAColumn) {
            setTasks((tasks) => {
                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                tasks[activeIndex].columnId = overId;
                return arrayMove(tasks, activeIndex, activeIndex);
            });
        }
    };

    function generateId() {
        return Math.floor(Math.random() * 10001);
    }

    const taskCount = tasks.length;

    return (
        <div className="min-h-screen w-full bg-[#F4F7FE] p-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">Kanban Board</h1>
                            <p className="text-sm text-gray-500">{taskCount} task{taskCount !== 1 ? 's' : ''} in progress</p>
                        </div>
                        {taskCount > 0 && (
                            <button
                                onClick={clearAllTasks}
                                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Trash2 size={18} />
                                Clear Board
                            </button>
                        )}
                    </div>
                </div>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                    onDragOver={onDragOver}
                >
                    <div className="flex flex-col gap-6">
                        <SortableContext items={columnsId}>
                            {columns.map((col) => (
                                <Column
                                    key={col.id}
                                    column={col}
                                    tasks={tasks.filter((task) => task.columnId === col.id)}
                                    addTask={addTask}
                                    deleteTask={deleteTask}
                                />
                            ))}
                        </SortableContext>
                    </div>

                    {typeof document !== 'undefined' && (
                        <DragOverlay>
                            {activeColumn && (
                                <Column
                                    column={activeColumn}
                                    tasks={tasks.filter((task) => task.columnId === activeColumn.id)}
                                    addTask={addTask}
                                    deleteTask={deleteTask}
                                />
                            )}
                            {activeTask && (
                                <TaskCard task={activeTask} deleteTask={deleteTask} />
                            )}
                        </DragOverlay>
                    )}
                </DndContext>
            </div>
        </div>
    );
};

export default KanbanBoard;
