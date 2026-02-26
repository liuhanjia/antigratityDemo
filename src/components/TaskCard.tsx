"use client";

import { Draggable } from "@hello-pangea/dnd";
import { GripVertical } from "lucide-react";

export interface Task {
  id: string;
  content: string;
}

interface TaskCardProps {
  task: Task;
  index: number;
}

export function TaskCard({ task, index }: TaskCardProps) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`
            relative flex items-center p-4 mb-3 bg-slate-800 rounded-xl border border-slate-700
            shadow-sm hover:border-slate-600 transition-colors group
            ${snapshot.isDragging ? "shadow-2xl shadow-indigo-500/20 border-indigo-500/50 rotate-2 z-50 bg-slate-800/95 backdrop-blur" : ""}
          `}
        >
          {/* 拖拽抓手 */}
          <div
            {...provided.dragHandleProps}
            className="absolute left-2 text-slate-500 hover:text-slate-300 transition-colors p-1 rounded cursor-grab active:cursor-grabbing"
          >
            <GripVertical size={16} />
          </div>
          
          {/* 卡片内容 */}
          <div className="pl-6 text-slate-200 text-sm font-medium leading-relaxed">
            {task.content}
          </div>
        </div>
      )}
    </Draggable>
  );
}
