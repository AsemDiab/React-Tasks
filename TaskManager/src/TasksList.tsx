import TaskCard from './TaskCard'
import type { Task } from './utils/TaskManger'
type TasksListProp={tasks:Task[],setTasks:(newValue:Task[])=>void}
export default function TasksList({tasks,setTasks}:TasksListProp) {
  return (
            <ul className="TaskList" id="TaskList">
                {
                    tasks.map((task:Task,index:number)=>{
                        return <TaskCard key={task.task + index} status={task.status} content={task.task} index={index} setTasks={setTasks}/>

                    })
                }
            </ul>

  )
}