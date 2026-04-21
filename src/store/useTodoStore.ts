import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import type {Task, TaskList, Priority} from '@/types';

interface Store {
	tasks: Task[];
	lists: TaskList[];
	selectedListId: string;
	selectedTaskId: string | null;

	addTask: (title: string, listId: string) => void;
	updateTask: (id: string, updates: Partial<Task>) => void;
	deleteTask: (id: string) => void;
	toggleTask: (id: string) => void;

	addList: (name: string, emoji: string) => void;
	deleteList: (id: string) => void;

	setSelectedList: (id: string) => void;
	setSelectedTask: (id: string | null) => void;
}

export const useTodoStore = create<Store>()(
	persist(
		(set) => ({
			tasks: [],
			lists: [],
			selectedListId: 'all',
			selectedTaskId: null,

			addTask: (title, listId) =>
				set((s) => ({
					tasks: [
						...s.tasks,
						{
							id: crypto.randomUUID(),
							title,
							description: '',
							completed: false,
							createdAt: new Date().toISOString(),
							priority: 'none' as Priority,
							listId,
						},
					],
				})),

			updateTask: (id, updates) =>
				set((s) => ({
					tasks: s.tasks.map((t) => (t.id === id ? {...t, ...updates} : t)),
				})),

			deleteTask: (id) =>
				set((s) => ({
					tasks: s.tasks.filter((t) => t.id !== id),
					selectedTaskId: s.selectedTaskId === id ? null : s.selectedTaskId,
				})),

			toggleTask: (id) =>
				set((s) => ({
					tasks: s.tasks.map((t) =>
						t.id === id
							? {
								...t,
								completed: !t.completed,
								completedAt: !t.completed ? new Date().toISOString() : undefined,
							}
							: t
					),
				})),

			addList: (name, emoji) =>
				set((s) => ({
					lists: [...s.lists, {id: crypto.randomUUID(), name, emoji}],
				})),

			deleteList: (id) =>
				set((s) => ({
					lists: s.lists.filter((l) => l.id !== id),
					tasks: s.tasks.filter((t) => t.listId !== id),
					selectedListId: s.selectedListId === id ? 'all' : s.selectedListId,
					selectedTaskId: null,
				})),

			setSelectedList: (id) => set({selectedListId: id, selectedTaskId: null}),
			setSelectedTask: (id) => set({selectedTaskId: id}),
		}),
		{name: 'todo-v1'}
	)
);