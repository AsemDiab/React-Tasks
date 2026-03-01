import taskManager, { type Task } from "./utils/TaskManger"

type TasksListHeaderProp={
    setTasks:(newValue:Task[])=>void
}
export default function TasksListHeader({setTasks}:TasksListHeaderProp) {
  return (
    <div className="head">
          <h1 className="ListHeader"><i>Tasks</i></h1>
          <div className="buttonContainer">
            <button id="clearCompletedBtn" onClick={()=>{taskManager.clearCompleted();const updatedTasks = taskManager.getTasks()??[];
            setTasks([...updatedTasks]);}}
            >clear Completed</button>
            <button id="clearAllBtn" onClick={()=>{taskManager.clearAll();const updatedTasks = taskManager.getTasks()??[];
            setTasks([...updatedTasks]);}
}>clear all</button>
          </div>
        </div>
  )
}
