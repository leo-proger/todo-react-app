import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Trash2, X } from 'lucide-react';
import { useTodoStore } from '@/store/useTodoStore';
import type { Priority } from '@/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
	Select, SelectContent, SelectItem,
	SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { DatePicker } from './DatePicker';

export function EditPanel() {
	const { tasks, selectedTaskId, updateTask, deleteTask, setSelectedTask } = useTodoStore();
	const task = tasks.find(t => t.id === selectedTaskId);

	const [title, setTitle] = useState('');
	const [desc, setDesc] = useState('');

	useEffect(() => {
		if (task) { setTitle(task.title); setDesc(task.description); }
	}, [task?.id]);

	if (!task) return null;

	return (
		<motion.aside
			initial={{ x: 48, opacity: 0 }}
			animate={{ x: 0, opacity: 1 }}
			exit={{ x: 48, opacity: 0 }}
			transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
			className="w-80 h-full border-l bg-white flex flex-col shrink-0"
		>
			{/* Header */}
			<div className="flex items-center justify-between px-5 py-3.5 border-b">
				<span className="text-xs text-gray-400">Детали</span>
				<Button
					size="icon"
					variant="ghost"
					className="h-7 w-7"
					onClick={() => setSelectedTask(null)}
				>
					<X size={15} />
				</Button>
			</div>

			{/* Body */}
			<div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
				{/* Title */}
				<Input
					value={title}
					onChange={e => setTitle(e.target.value)}
					onBlur={() => title.trim() && updateTask(task.id, { title: title.trim() })}
					className="text-sm font-medium border-none px-0 shadow-none focus-visible:ring-0 h-auto rounded-none"
					placeholder="Название"
				/>

				{/* Description */}
				<Textarea
					value={desc}
					onChange={e => setDesc(e.target.value)}
					onBlur={() => updateTask(task.id, { description: desc })}
					placeholder="Описание..."
					className="text-sm text-gray-500 border-none px-0 shadow-none focus-visible:ring-0 resize-none min-h-[72px] rounded-none"
				/>

				<Separator />

				{/* Due date */}
				<div className="space-y-1.5">
					<p className="text-[11px] uppercase tracking-wider text-gray-400">Срок выполнения</p>
					<DatePicker
						date={task.dueDate ? new Date(task.dueDate) : undefined}
						onChange={d => updateTask(task.id, { dueDate: d?.toISOString() })}
					/>
				</div>

				{/* Priority */}
				<div className="space-y-1.5">
					<p className="text-[11px] uppercase tracking-wider text-gray-400">Приоритет</p>
					<Select
						value={task.priority}
						onValueChange={v => updateTask(task.id, { priority: v as Priority })}
					>
						<SelectTrigger className="h-8 text-xs w-full">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="none">Без приоритета</SelectItem>
							<SelectItem value="low">🔵 Низкий</SelectItem>
							<SelectItem value="medium">🟡 Средний</SelectItem>
							<SelectItem value="high">🔴 Высокий</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<Separator />

				{/* Meta */}
				<div className="space-y-1.5 text-[11px] text-gray-400">
					<p>Создано: {format(new Date(task.createdAt), 'd MMM yyyy, HH:mm', { locale: ru })}</p>
					{task.completedAt && (
						<p>Выполнено: {format(new Date(task.completedAt), 'd MMM yyyy, HH:mm', { locale: ru })}</p>
					)}
				</div>
			</div>

			{/* Footer */}
			<div className="px-5 py-3 border-t">
				<Button
					variant="ghost"
					size="sm"
					className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 gap-1.5 text-xs"
					onClick={() => deleteTask(task.id)}
				>
					<Trash2 size={13} /> Удалить задачу
				</Button>
			</div>
		</motion.aside>
	);
}