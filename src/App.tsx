import {AnimatePresence} from 'framer-motion';
import {Sidebar} from '@/components/Sidebar';
import {TaskList} from '@/components/TaskList';
import {EditPanel} from '@/components/EditPanel';
import {useTodoStore} from '@/store/useTodoStore';

export default function App() {
	const selectedTaskId = useTodoStore(s => s.selectedTaskId);

	return (
		<div className="flex h-screen bg-white overflow-hidden">
			<Sidebar/>
			<TaskList/>
			<AnimatePresence>
				{selectedTaskId && <EditPanel key={selectedTaskId}/>}
			</AnimatePresence>
		</div>
	);
}