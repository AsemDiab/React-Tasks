import { useState, type MouseEventHandler } from 'react'
type TaskCardProp={
    index:number,
    status:boolean,
    content:string,
    deleteTask: (index: number) => void,
    toggleStatus:(index: number) => void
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
    

export default function TaskCard({index,status,content,deleteTask,toggleStatus}:TaskCardProp) {

    const [isExtended,setIsExtended]=useState<boolean>(false)


  return (
    <li  className="TaskCard scalingHover">
          <input type="checkbox" name=""  id="" checked={status} onChange={()=>{
            toggleStatus(index);  
          }} /><p  className={status ? "done" : ""}><span>{contentGenerator(content,isExtended)}</span>{content.length>20?<ExpandButton isExtended={isExtended} toggleExtended={()=>setIsExtended(prev=>!prev)} />:""} </p>
          <button className="deleteButton" onClick={()=>{
            deleteTask(index);  
           
          }}></button> 
        </li>
  )
}

const ExpandButton=({isExtended,toggleExtended}:ExpandButtonProp)=>{

    return(
        <span className="expandButton" onClick={(e)=>toggleExtended(e)}>show{isExtended?"less":" more"}</span>
    )
}
