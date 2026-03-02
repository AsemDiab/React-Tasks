import TaskCard from "./TaskCard";
import type { Task } from "./utils/TaskManger";
type TasksListProp = { tasks: Task[]; deleteTask: (index: number) => void,toggleStatus:(index: number) => void };
export default function TasksList({ tasks,deleteTask,toggleStatus }: TasksListProp) {
  return (
    <ul className="TaskList" id="TaskList">
      {tasks.map((task: Task, index: number) => {
        return (
          <TaskCard
            key={task.task + index}
            status={task.status}
            content={task.task}
            index={index}
            deleteTask={deleteTask} 
            toggleStatus={toggleStatus}
            
          />
        );
      })}
    </ul>
  );
}
