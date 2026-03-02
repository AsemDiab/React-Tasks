
type TasksListHeaderProp={
    clearTasks:()=>void,
    clearCompleted:()=>void,
}
export default function TasksListHeader({clearCompleted,clearTasks}:TasksListHeaderProp) {
  return (
    <div className="head">
          <h1 className="ListHeader"><i>Tasks</i></h1>
          <div className="buttonContainer">
            <button id="clearCompletedBtn" onClick={()=>{ clearCompleted()}}
            >clear Completed</button>
            <button id="clearAllBtn" onClick={()=>{clearTasks()}
}>clear all</button>
          </div>
        </div>
  )
}
