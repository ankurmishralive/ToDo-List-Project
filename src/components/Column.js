import React, { useMemo, useState } from 'react';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { Plus, List, Clock, CheckCircle } from 'lucide-react';
import TaskCard from './TaskCard';

const Column = ({ column, tasks, addTask, deleteTask }) => {
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const tasksIds = useMemo(() => {
        return tasks.map((task) => task.id);
    }, [tasks]);

    const { setNodeRef } = useSortable({
        id: column.id,
        data: {
            type: 'Column',
            column,
        },
    });

    const handleAddTask = () => {
        if (title.trim()) {
            addTask(column.id, title.trim(), description.trim());
            setTitle('');
            setDescription('');
            setShowForm(false);
        }
    };

    const handleCancel = () => {
        setTitle('');
        setDescription('');
        setShowForm(false);
    };

    // Get icon and badge color based on column id
    const getColumnIcon = () => {
        switch (column.id) {
            case 'todo':
                return <List size={20} />;
            case 'in-progress':
                return <Clock size={20} />;
            case 'done':
                return <CheckCircle size={20} />;
            default:
                return <List size={20} />;
        }
    };

    const getBadgeColor = () => {
        switch (column.id) {
            case 'todo':
                return 'bg-blue-100 text-blue-600';
            case 'in-progress':
                return 'bg-yellow-100 text-yellow-600';
            case 'done':
                return 'bg-green-100 text-green-600';
            default:
                return 'bg-gray-100 text-gray-600';
        }
    };

    const getEmptyStateIcon = () => {
        switch (column.id) {
            case 'todo':
                return <List size={40} className="text-gray-300" />;
            case 'in-progress':
                return <Clock size={40} className="text-gray-300" />;
            case 'done':
                return <CheckCircle size={40} className="text-gray-300" />;
            default:
                return <List size={40} className="text-gray-300" />;
        }
    };

    const getEmptyStateText = () => {
        switch (column.id) {
            case 'todo':
                return 'No tasks to do';
            case 'in-progress':
                return 'Nothing in progress';
            case 'done':
                return '';
            default:
                return 'No tasks';
        }
    };

    const getEmptyStateSubtext = () => {
        switch (column.id) {
            case 'todo':
                return 'Add your first task to get started';
            case 'in-progress':
                return 'Drag tasks from To Do to start working';
            default:
                return '';
        }
    };

    return (
        <div
            ref={setNodeRef}
            className="bg-white rounded-lg border border-gray-200 p-4"
        >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    {getColumnIcon()}
                    <h3 className="font-semibold text-gray-800">{column.title}</h3>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor()}`}>
                    {tasks.length}
                </span>
            </div>

            {/* Add Task Form (only for To Do) */}
            {column.id === 'todo' && (
                <>
                    {!showForm ? (
                        <button
                            onClick={() => setShowForm(true)}
                            className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 mb-4 flex items-center justify-center gap-2 text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <Plus size={18} />
                            <span>Add Task</span>
                        </button>
                    ) : (
                        <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <input
                                type="text"
                                placeholder="Task title *"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                autoFocus
                            />
                            <textarea
                                placeholder="Description (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                rows="3"
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={handleAddTask}
                                    disabled={!title.trim()}
                                    className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md transition-colors"
                                >
                                    Add Task
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-md transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Tasks List */}
            <div className="flex flex-col gap-3 min-h-[100px]">
                <SortableContext items={tasksIds}>
                    {tasks.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                            {getEmptyStateIcon()}
                            <p className="mt-3 text-sm font-medium text-gray-500">{getEmptyStateText()}</p>
                            <p className="mt-1 text-xs text-gray-400">{getEmptyStateSubtext()}</p>
                        </div>
                    ) : (
                        tasks.map((task) => (
                            <TaskCard key={task.id} task={task} deleteTask={deleteTask} />
                        ))
                    )}
                </SortableContext>
            </div>
        </div>
    );
};

export default Column;
