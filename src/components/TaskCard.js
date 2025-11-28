import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2, GripVertical } from 'lucide-react';

const TaskCard = ({ task, deleteTask }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
        data: {
            type: 'Task',
            task,
        },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="bg-gray-50 border-2 border-blue-300 rounded-lg p-3 opacity-50"
            />
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="bg-white border border-gray-200 rounded-lg p-3 hover:border-gray-300 hover:shadow-sm transition-all group relative"
        >
            <div className="flex items-start gap-2">
                <div
                    {...attributes}
                    {...listeners}
                    className="cursor-grab active:cursor-grabbing pt-1 text-gray-400 hover:text-gray-600"
                >
                    <GripVertical size={16} />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm font-medium break-words">{task.title}</p>
                    {task.description && (
                        <p className="text-gray-500 text-xs mt-1 break-words">{task.description}</p>
                    )}
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(task.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity flex-shrink-0 pt-1"
                >
                    <Trash2 size={14} />
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
