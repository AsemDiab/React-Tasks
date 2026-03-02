
import { useState, useEffect } from 'react';
import './App.css'
import InputField from './InputField';
import TasksList from './TasksList';
import TasksListHeader from './TasksListHeader';
import type { Task } from './utils/TaskManger';
import { TasksStorageManager } from './utils/TaskManger';

function App() {
  const [loading,setLoading]=useState(true)

   const [tasks, setTasks] = useState(() => {
    setLoading(false)
    return TasksStorageManager.load("tasks") ?? [];
  });
  
  const [taskContent,setTaskContent]=useState<string>("")
  const key="tasks"
  

  

 

  useEffect(()=>{

    if(!loading)
    TasksStorageManager.store(key, tasks);

  },[tasks,loading])

  const addTask=(task: string)=> {
    setTasks([...tasks,{ task, status: false, isExtended: false }]);
  }

  const deleteTask=(index: number)=> {
    if (index > -1) {
      setTasks(tasks.filter((_,taskIndex:number)=>index!==taskIndex))
    }
  }

  const toggleStatus=(index: number)=> {
    if (index > -1) {
      setTasks(tasks.map((task:Task,taskIndex:number)=>index===taskIndex?{...task,status:!task.status}:task));
    }
  }


  const clearCompleted=()=>{
    setTasks(tasks.filter((task:Task) => !task.status));
  }

  const clearAll=()=> {setTasks([])}

  const submitForm=(e: React.FormEvent<HTMLFormElement>)=>{
     e.preventDefault();
  console.log(taskContent);
  if (taskContent.trim().length > 0)addTask(taskContent);
  setTaskContent("");
  }


  
  return (
  <div className="container">
       <form onSubmit={(e)=>submitForm(e)} className="form" id="TaskForm">
        <InputField value={taskContent} setTaskContent={setTaskContent}/>
        <input
          type="submit"
          value="add task"
          id="submitButton"
          className="scalingHover"
        />
      </form>

      <div className="TaskContainer">
        <TasksListHeader clearCompleted={clearCompleted} clearTasks={clearAll}/>
        <TasksList tasks={tasks} deleteTask={deleteTask} toggleStatus={toggleStatus} />
      </div>
        </div>
  )
}

export default App
