
import {  useState, type FormEvent } from 'react';
import './App.css'
import InputField from './InputField';
import TasksList from './TasksList';
import TasksListHeader from './TasksListHeader';
import type { Task } from './utils/TaskManger';
import taskManager from './utils/TaskManger';

function App() {

  const [tasks,setTasks]=useState<Task[]>(taskManager.getTasks()??[]);
  const [taskContent,setTaskContent]=useState<string>("")

  
  const submitForm=(e: FormEvent<HTMLFormElement>)=>{
     e.preventDefault();
  console.log(taskContent);
  // const task = (document.getElementById("taskInput") as HTMLInputElement).value;
  if (taskContent.trim().length > 0) taskManager.addTask(taskContent);
  setTaskContent("");
  setTasks(taskManager.getTasks()??[])
  }


  
  return (
  <div className="container">
       <form onSubmit={submitForm} className="form" id="TaskForm">
        <InputField value={taskContent} setTaskContent={setTaskContent}/>
        <input
          type="submit"
          value="add task"
          id="submitButton"
          className="scalingHover"
        />
      </form>

      <div className="TaskContainer">
        <TasksListHeader setTasks={setTasks}/>
        <TasksList tasks={tasks} setTasks={setTasks} />
      </div>
        </div>
  )
}

export default App
