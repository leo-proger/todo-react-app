import { useState } from 'react';
import { CalendarDays, CheckCheck, Inbox, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTodoStore } from '@/store/useTodoStore';
import { SPECIAL } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
	Dialog, DialogContent, DialogHeader,
	DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';

const SPECIAL_ITEMS = [
	{ id: SPECIAL.ALL,       label: 'Все задачи', icon: Inbox },
	{ id: SPECIAL.TODAY,     label: 'Сегодня',    icon: CalendarDays },
	{ id: SPECIAL.COMPLETED, label: 'Выполнено',  icon: CheckCheck },
];

const EMOJIS = ['📋', '🏠', '💼', '🎯', '📚', '🛒', '💡', '🎨'];

export function Sidebar() {
	const { tasks, lists, selectedListId, setSelectedList, addList, deleteList } = useTodoStore();
	const [open, setOpen] = useState(false);
	const [name, setName] = useState('');
	const [emoji, setEmoji] = useState('📋');

	const count = (id: string) => {
		if (id === SPECIAL.COMPLETED) return tasks.filter(t => t.completed).length;
		if (id === SPECIAL.TODAY) {
			const today = new Date().toDateString();
			return tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === today).length;
		}
		if (id === SPECIAL.ALL) return tasks.filter(t => !t.completed).length;
		return tasks.filter(t => t.listId === id && !t.completed).length;
	};

	const handleCreate = () => {
		if (!name.trim()) return;
		addList(name.trim(), emoji);
		setName('');
		setEmoji('📋');
		setOpen(false);
	};

	return (
		<aside className="w-60 h-full border-r flex flex-col py-5 px-2 shrink-0">
			<div className="px-3 mb-5">
				<span className="text-sm font-semibold tracking-tight">Tasks</span>
			</div>

			<nav className="flex-1 overflow-y-auto space-y-0.5">
				{/* Special */}
				{SPECIAL_ITEMS.map(({ id, label, icon: Icon }) => {
					const n = count(id);
					const active = selectedListId === id;
					return (
						<NavItem
							key={id}
							active={active}
							onClick={() => setSelectedList(id)}
							icon={<Icon size={15} />}
							label={label}
							count={n}
						/>
					);
				})}

				{/* Custom lists */}
				{lists.length > 0 && (
					<div className="pt-3 pb-1 px-3">
            <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">
              Мои списки
            </span>
					</div>
				)}
				{lists.map((list) => {
					const n = count(list.id);
					const active = selectedListId === list.id;
					return (
						<div key={list.id} className="group flex items-center pr-1">
							<NavItem
								active={active}
								onClick={() => setSelectedList(list.id)}
								icon={<span className="text-sm">{list.emoji}</span>}
								label={list.name}
								count={n}
								className="flex-1"
							/>
							<button
								onClick={() => deleteList(list.id)}
								className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md text-gray-400 hover:text-red-500"
							>
								<Trash2 size={13} />
							</button>
						</div>
					);
				})}
			</nav>

			{/* New list */}
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger asChild>
					<Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-gray-400 mt-1">
						<Plus size={15} /> Новый список
					</Button>
				</DialogTrigger>
				<DialogContent className="sm:max-w-xs">
					<DialogHeader>
						<DialogTitle className="text-sm">Новый список</DialogTitle>
					</DialogHeader>
					<div className="space-y-3 pt-1">
						<div className="flex flex-wrap gap-1.5">
							{EMOJIS.map(e => (
								<button
									key={e}
									onClick={() => setEmoji(e)}
									className={cn(
										'text-lg p-1.5 rounded-lg transition-colors',
										emoji === e ? 'bg-black text-white' : 'hover:bg-gray-100'
									)}
								>
									{e}
								</button>
							))}
						</div>
						<Input
							placeholder="Название"
							value={name}
							onChange={e => setName(e.target.value)}
							onKeyDown={e => e.key === 'Enter' && handleCreate()}
							autoFocus
							className="text-sm"
						/>
						<Button className="w-full" size="sm" onClick={handleCreate}>
							Создать
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</aside>
	);
}

function NavItem({
	                 active, onClick, icon, label, count, className,
                 }: {
	active: boolean;
	onClick: () => void;
	icon: React.ReactNode;
	label: string;
	count: number;
	className?: string;
}) {
	return (
		<button
			onClick={onClick}
			className={cn(
				'relative w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left',
				active ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100',
				className
			)}
		>
			{active && (
				<motion.span
					layoutId="sidebar-active"
					className="absolute inset-0 rounded-lg bg-black -z-10"
					transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
				/>
			)}
			<span className={active ? 'text-white' : 'text-gray-500'}>{icon}</span>
			<span className="flex-1 truncate">{label}</span>
			{count > 0 && (
				<span className={cn('text-xs tabular-nums', active ? 'text-gray-400' : 'text-gray-400')}>
          {count}
        </span>
			)}
		</button>
	);
}