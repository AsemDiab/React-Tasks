import { useState, type MouseEventHandler } from 'react'
import taskManager, { type Task } from './utils/TaskManger'
type TaskCardProp={
    index:number,
    status:boolean,
    content:string,
    setTasks:(newValue:Task[])=>void
}

type ExpandButtonProp={
    isExtended:boolean,
    toggleExtended:MouseEventHandler
}


    const contentGenerator=(
  task: string,
  isExtended: boolean,
) =>{
  if (task.length > 20 && !isExtended)
    return (
      task.slice(0, 20) +
      "..." 
    );
  if (task.length > 20 && isExtended)
    return (
      task 
    );
  return task;
}
    

export default function TaskCard({index,status,content,setTasks}:TaskCardProp) {

    const [isExtended,setIsExtended]=useState<boolean>(false)


  return (
    <li  className="TaskCard scalingHover">
          <input type="checkbox" name=""  id="" checked={status} onChange={()=>{
            taskManager.toggleStatus(index);  
            const updatedTasks = taskManager.getTasks()??[];
            setTasks([...updatedTasks]);
          }} /><p  className={status ? "done" : ""}>{contentGenerator(content,isExtended)} {content.length>20?<ExpandButton isExtended={isExtended} toggleExtended={()=>setIsExtended(prev=>!prev)} />:""} </p>
          <button className="deleteButton" onClick={()=>{
            taskManager.deleteTask(index);  
            const updatedTasks = taskManager.getTasks()??[];
            setTasks([...updatedTasks]);
          }}></button> 
        </li>
  )
}

const ExpandButton=({isExtended,toggleExtended}:ExpandButtonProp)=>{

    return(
        <span className="expandButton" onClick={(e)=>toggleExtended(e)}>show{isExtended?"less":" more"}</span>
    )
}
