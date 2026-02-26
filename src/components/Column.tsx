"use client";

import { StrictModeDroppable } from "./StrictModeDroppable";
import { Task, TaskCard } from "./TaskCard";

interface ColumnProps {
    id: string;
    title: string;
    tasks: Task[];
}

export function Column({ id, title, tasks }: ColumnProps) {
    return (
        <div className="flex flex-col bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl w-80 max-h-full flex-shrink-0">
            {/* 列头部 */}
            <div className="p-4 flex items-center justify-between border-b border-slate-700/50">
                <h2 className="font-semibold text-slate-100 flex items-center gap-2 tracking-wide">
                    {title}
                    <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                        {tasks.length}
                    </span>
                </h2>
            </div>

            {/* 拖放区域 */}
            <StrictModeDroppable droppableId={id}>
                {(provided, snapshot) => (
                    <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`
              flex-1 p-3 overflow-y-auto min-h-[150px]
              transition-colors duration-200
              ${snapshot.isDraggingOver ? "bg-slate-800/30" : ""}
            `}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard key={task.id} task={task} index={index} />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </StrictModeDroppable>
        </div>
    );
}
