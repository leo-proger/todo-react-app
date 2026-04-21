import { useState } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { CalendarIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

interface Props {
	date?: Date;
	onChange: (date?: Date) => void;
}

export function DatePicker({ date, onChange }: Props) {
	const [open, setOpen] = useState(false);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					variant="outline"
					size="sm"
					className={cn(
						'h-8 gap-1.5 font-normal text-xs',
						!date && 'text-muted-foreground'
					)}
				>
					<CalendarIcon size={13} />
					{date ? format(date, 'd MMM yyyy', { locale: ru }) : 'Срок'}
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-0" align="start">
				<Calendar
					mode="single"
					selected={date}
					onSelect={(d) => { onChange(d); setOpen(false); }}
					initialFocus
				/>
				{date && (
					<div className="p-2 border-t">
						<Button
							variant="ghost"
							size="sm"
							className="w-full text-xs text-muted-foreground"
							onClick={() => { onChange(undefined); setOpen(false); }}
						>
							<X size={12} className="mr-1" /> Убрать дату
						</Button>
					</div>
				)}
			</PopoverContent>
		</Popover>
	);
}