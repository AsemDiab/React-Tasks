import type { Task, TasksListProp } from '../global/types';
import Card from './Card';

export default function CardsList({ tasks, deleteTask, toggleStatus }: TasksListProp) {
  return (
    <ul className="TaskList" id="TaskList">
      {tasks.map(({ task, status }: Task, index: number) => {
        return (
          <Card
            key={task + index}
            status={status}
            content={task}
            index={index}
            deleteTask={deleteTask}
            toggleStatus={toggleStatus}
          />
        );
      })}
    </ul>
  );
}
