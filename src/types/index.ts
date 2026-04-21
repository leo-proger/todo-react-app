export type Priority = 'none' | 'low' | 'medium' | 'high';

export interface Task {
	id: string;
	title: string;
	description: string;
	completed: boolean;
	createdAt: string;      // ISO
	dueDate?: string;       // ISO
	completedAt?: string;   // ISO
	priority: Priority;
	listId: string;
}

export interface TaskList {
	id: string;
	name: string;
	emoji: string;
}

export const SPECIAL = {
	ALL: 'all',
	TODAY: 'today',
	COMPLETED: 'completed',
} as const;

export type SpecialId = typeof SPECIAL[keyof typeof SPECIAL];