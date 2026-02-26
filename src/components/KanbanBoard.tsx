"use client";

import { useEffect, useState } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { Column } from "./Column";
import { Task } from "./TaskCard";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, User } from "lucide-react";

// 初始化假数据
const initialData: Record<string, { id: string; title: string; tasks: Task[] }> = {
    todo: {
        id: "todo",
        title: "待办事项 (To Do)",
        tasks: [
            { id: "task-1", content: "完成 Next.js + Tailwind 环境搭建" },
            { id: "task-2", content: "设计全栈数据库表结构 (Prisma)" },
            { id: "task-3", content: "研究 dnd-kit 或 hello-pangea 的拖拽动画" },
        ],
    },
    inProgress: {
        id: "inProgress",
        title: "进行中 (In Progress)",
        tasks: [
            { id: "task-4", content: "开发 Kanban 拖拽交互的核心组件" },
        ],
    },
    done: {
        id: "done",
        title: "已完成 (Done)",
        tasks: [
            { id: "task-5", content: "制定 AI 编程助手 Cursor Rules" },
            { id: "task-6", content: "清理本地冗余文件" },
        ],
    },
};

export function KanbanBoard() {
    const { user, logout } = useAuthStore();
    const [data, setData] = useState(initialData);
    const [isClient, setIsClient] = useState(false);

    // 避免 Next.js SSR 水合(Hydration) 报错，确保证件只在客户端渲染拖拽上下文
    useEffect(() => {
        setIsClient(true);
    }, []);

    const onDragEnd = (result: DropResult) => {
        const { destination, source } = result;

        // 如果没有拖拽到有效目标（例如拖到了列外），则原样退回
        if (!destination) return;

        // 如果拖拽到原来的位置，不做任何事
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) return;

        const sourceCol = data[source.droppableId];
        const destCol = data[destination.droppableId];

        // 同一列内部拖拽排序
        if (sourceCol === destCol) {
            const newTasks = Array.from(sourceCol.tasks);
            const [removed] = newTasks.splice(source.index, 1);
            newTasks.splice(destination.index, 0, removed);

            setData({
                ...data,
                [sourceCol.id]: {
                    ...sourceCol,
                    tasks: newTasks,
                },
            });
            return;
        }

        // 跨列转移卡片
        const sourceTasks = Array.from(sourceCol.tasks);
        const destTasks = Array.from(destCol.tasks);
        const [removed] = sourceTasks.splice(source.index, 1);
        destTasks.splice(destination.index, 0, removed);

        setData({
            ...data,
            [sourceCol.id]: {
                ...sourceCol,
                tasks: sourceTasks,
            },
            [destCol.id]: {
                ...destCol,
                tasks: destTasks,
            },
        });
    };

    const [newTaskContent, setNewTaskContent] = useState("");

    const handleInputSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!newTaskContent.trim()) return;

        const newTask: Task = {
            id: `task-${Date.now()}`,
            content: newTaskContent.trim(),
        };

        const todoCol = data["todo"];
        setData({
            ...data,
            todo: {
                ...todoCol,
                tasks: [newTask, ...todoCol.tasks],
            },
        });

        setNewTaskContent(""); // 清空输入框
    };

    if (!isClient) {
        return null; // 或者返回一个骨架屏 Skeleton
    }

    return (
        <div className="flex flex-col h-full w-full">
            {/* 头部导航区域并入状态管理层 */}
            <header className="mb-8 mt-4 flex flex-col lg:flex-row justify-between items-center z-10 w-full gap-4 lg:gap-0">
                <div className="space-y-1 text-center lg:text-left flex items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-400 tracking-tight">
                            看板空间
                        </h1>
                        <p className="text-slate-400 font-medium text-sm sm:text-base">Next.js + Tailwind 极速开发</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <form onSubmit={handleInputSubmit} className="flex gap-2 w-full sm:w-auto">
                        <input
                            type="text"
                            value={newTaskContent}
                            onChange={(e) => setNewTaskContent(e.target.value)}
                            placeholder="输入新任务..."
                            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-900/50 backdrop-blur border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all w-full lg:w-64 shadow-inner"
                        />
                        <button
                            type="submit"
                            disabled={!newTaskContent.trim()}
                            className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium shadow-lg shadow-indigo-500/30 transition-all border border-indigo-400/30 cursor-pointer active:scale-95 whitespace-nowrap"
                        >
                            新建
                        </button>
                    </form>

                    {user && (
                        <div className="flex items-center gap-3 bg-slate-900/50 backdrop-blur border border-slate-700 px-4 py-2.5 rounded-xl text-slate-200 shadow-inner shrink-0 mt-2 sm:mt-0">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-indigo-500/20 rounded-lg">
                                    <User className="w-4 h-4 text-indigo-400" />
                                </div>
                                <span className="font-semibold text-sm mr-1">{user.nickname || user.username}</span>
                            </div>
                            <div className="w-px h-5 bg-slate-700 mx-1"></div>
                            <button
                                onClick={() => logout()}
                                className="text-slate-400 hover:text-red-400 transition-colors p-1 flex items-center gap-1 group"
                                title="登出"
                            >
                                <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex flex-col md:flex-row gap-6 h-full items-center md:items-start overflow-y-auto md:overflow-x-auto overflow-x-hidden p-2 mask-edges pb-32 md:pb-8 w-full">
                    {Object.values(data).map((column) => (
                        <Column key={column.id} id={column.id} title={column.title} tasks={column.tasks} />
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
}
