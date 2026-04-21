import { motion } from 'framer-motion';
import { format, isToday, isPast } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { Task } from '@/types';
import { useTodoStore } from '@/store/useTodoStore';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

const PRIORITY_DOT: Record<string, string> = {
	high:   'bg-red-400',
	medium: 'bg-amber-400',
	low:    'bg-sky-400',
	none:   'bg-transparent',
};

export function TaskItem({ task }: { task: Task }) {
	const { toggleTask, setSelectedTask, selectedTaskId } = useTodoStore();
	const selected = selectedTaskId === task.id;

	const overdue = task.dueDate && isPast(new Date(task.dueDate)) && !task.completed;
	const dueToday = task.dueDate && isToday(new Date(task.dueDate));

	return (
		<motion.div
			layout
			initial={{ opacity: 0, y: -6 }}
			animate={{ opacity: task.completed ? 0.55 : 1, y: 0 }}
			exit={{ opacity: 0, scale: 0.97 }}
			transition={{ duration: 0.18 }}
			onClick={() => setSelectedTask(selected ? null : task.id)}
			className={cn(
				'group flex items-start gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors',
				selected ? 'bg-gray-100' : 'hover:bg-gray-50/80'
			)}
		>
			{/* Priority */}
			<span
				className={cn('mt-[5px] w-1.5 h-1.5 rounded-full shrink-0', PRIORITY_DOT[task.priority])}
			/>

			{/* Checkbox */}
			<div
				onClick={e => { e.stopPropagation(); toggleTask(task.id); }}
				className="mt-0.5"
			>
				<Checkbox
					checked={task.completed}
					className="rounded-full data-[state=checked]:bg-black data-[state=checked]:border-black"
				/>
			</div>

			{/* Content */}
			<div className="flex-1 min-w-0">
				<p className={cn(
					'text-sm leading-snug',
					task.completed ? 'line-through text-gray-400' : 'text-gray-900'
				)}>
					{task.title}
				</p>
				{task.description && (
					<p className="text-xs text-gray-400 truncate mt-0.5">{task.description}</p>
				)}
				{task.dueDate && (
					<p className={cn(
						'text-[11px] mt-1',
						overdue ? 'text-red-500' : dueToday ? 'text-blue-500' : 'text-gray-400'
					)}>
						{format(new Date(task.dueDate), 'd MMM', { locale: ru })}
					</p>
				)}
			</div>
		</motion.div>
	);
}