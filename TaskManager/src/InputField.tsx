import  { type ChangeEvent } from 'react'

type InputFieldProp={
    value:string,
    setTaskContent:(newValue:string)=>void
}
export default function InputField({
    value,
    setTaskContent
}:InputFieldProp) {
  return (
     <div className="inputField">
          <label htmlFor="taskInput"><h5>Task</h5></label>
          <input type="text" name="" id="taskInput"  value={value} onChange={(e:ChangeEvent<HTMLInputElement>)=>setTaskContent(e.target.value)} placeholder="Enter a task"/>
        </div>
  )
}
