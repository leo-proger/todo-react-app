import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { isToday } from 'date-fns';
import { Plus } from 'lucide-react';
import { useTodoStore } from '@/store/useTodoStore';
import { SPECIAL } from '@/types';
import { TaskItem } from './TaskItem';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const LABELS: Record<string, string> = {
	all: 'Все задачи',
	today: 'Сегодня',
	completed: 'Выполнено',
};

export function TaskList() {
	const { tasks, lists, selectedListId, addTask } = useTodoStore();
	const [adding, setAdding] = useState(false);
	const [draft, setDraft] = useState('');

	const listName =
		LABELS[selectedListId] ?? lists.find(l => l.id === selectedListId)?.name ?? '';

	// Split tasks for this view
	const getTaskSections = () => {
		const sid = selectedListId;

		if (sid === SPECIAL.COMPLETED) {
			const done = tasks
				.filter(t => t.completed)
				.sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
			return { active: [], done };
		}

		let base = tasks;
		if (sid === SPECIAL.TODAY) {
			base = tasks.filter(t => t.dueDate && isToday(new Date(t.dueDate)));
		} else if (sid !== SPECIAL.ALL) {
			base = tasks.filter(t => t.listId === sid);
		}

		const active = base
			.filter(t => !t.completed)
			.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
		const done = base
			.filter(t => t.completed)
			.sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());

		return { active, done };
	};

	const { active, done } = getTaskSections();
	const isCompletedView = selectedListId === SPECIAL.COMPLETED;
	const canAdd = !isCompletedView;

	const handleAdd = () => {
		if (!draft.trim()) return;
		const listId =
			[SPECIAL.ALL, SPECIAL.TODAY, SPECIAL.COMPLETED].includes(selectedListId as any)
				? 'inbox'
				: selectedListId;
		addTask(draft.trim(), listId);
		setDraft('');
		setAdding(false);
	};

	return (
		<div className="flex-1 flex flex-col h-full overflow-hidden">
			{/* Header */}
			<div className="px-8 pt-8 pb-4 border-b">
				<h1 className="text-2xl font-semibold tracking-tight">{listName}</h1>
				<p className="text-xs text-gray-400 mt-1">
					{active.length > 0
						? `${active.length} активн${active.length === 1 ? 'ая' : 'ых'}`
						: 'Нет активных задач'}
				</p>
			</div>

			{/* Content */}
			<div className="flex-1 overflow-y-auto px-4 py-4">
				{/* Add task */}
				{canAdd && (
					<div className="mb-3">
						<AnimatePresence mode="wait">
							{adding ? (
								<motion.div
									key="input"
									initial={{ opacity: 0, y: -4 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -4 }}
									transition={{ duration: 0.15 }}
									className="flex gap-2 px-3"
								>
									<Input
										autoFocus
										value={draft}
										onChange={e => setDraft(e.target.value)}
										onKeyDown={e => {
											if (e.key === 'Enter') handleAdd();
											if (e.key === 'Escape') { setAdding(false); setDraft(''); }
										}}
										placeholder="Название задачи..."
										className="text-sm h-8"
									/>
									<Button size="sm" className="h-8 text-xs" onClick={handleAdd}>
										Добавить
									</Button>
									<Button
										size="sm"
										variant="ghost"
										className="h-8 text-xs"
										onClick={() => { setAdding(false); setDraft(''); }}
									>
										Отмена
									</Button>
								</motion.div>
							) : (
								<motion.button
									key="btn"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									onClick={() => setAdding(true)}
									className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-gray-600 transition-colors w-full rounded-xl hover:bg-gray-50"
								>
									<Plus size={16} /> Добавить задачу
								</motion.button>
							)}
						</AnimatePresence>
					</div>
				)}

				{/* Empty state */}
				{active.length === 0 && done.length === 0 && (
					<div className="flex items-center justify-center h-40">
						<p className="text-sm text-gray-300">Задач нет</p>
					</div>
				)}

				{/* Active tasks */}
				<div className="space-y-0.5">
					<AnimatePresence initial={false} mode="popLayout">
						{active.map(t => <TaskItem key={t.id} task={t} />)}
					</AnimatePresence>
				</div>

				{/* Completed section */}
				{done.length > 0 && (
					<motion.div layout className="mt-5">
						<p className="text-[10px] uppercase tracking-widest text-gray-400 px-3 mb-2">
							Выполнено · {done.length}
						</p>
						<div className="space-y-0.5">
							<AnimatePresence initial={false} mode="popLayout">
								{done.map(t => <TaskItem key={t.id} task={t} />)}
							</AnimatePresence>
						</div>
					</motion.div>
				)}
			</div>
		</div>
	);
}