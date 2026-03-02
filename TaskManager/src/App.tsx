import { useState, useEffect } from 'react';
import './styles/App.css';
import InputField from './components/InputField';
import TasksList from './components/CardList';

import { TasksStorageManager } from './common/TasksStorageManager';
import { TASKS } from './common/constants';
import type { Task } from './global/types';

function App() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (newTask: Task) => {
    const { task, status, isExtended } = newTask;
    setTasks([...tasks, { task, status, isExtended }]);
  };

  const deleteTask = (index: number) => {
    if (index > -1) {
      setTasks(tasks.filter((_, taskIndex: number) => index !== taskIndex));
    }
  };

  const toggleStatus = (index: number) => {
    if (index > -1) {
      setTasks(
        tasks.map((task: Task, taskIndex: number) =>
          index === taskIndex ? { ...task, status: !task.status } : task,
        ),
      );
    }
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task: Task) => !task.status));
  };

  const clearAll = () => {
    setTasks([]);
  };

  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const taskContent = formData.get('taskContent');
    if ((taskContent?.toString() ?? '').trim()?.length > 0)
      addTask({
        task: taskContent?.toString() ?? '',
        status: false,
        isExtended: false,
      });
    e.currentTarget.reset();
  };

  useEffect(() => {
    function foo() {
      setTasks(TasksStorageManager.load(TASKS));
      setLoading(false);
    }

    foo();
  }, []);

  useEffect(() => {
    if (!loading) {
      TasksStorageManager.store(TASKS, tasks);
    }
  }, [tasks, loading]);

  return (
    <div className="container">
      <form onSubmit={(e) => submitForm(e)} className="form" id="TaskForm">
        <InputField />
        <input type="submit" value="add task" id="submitButton" className="scalingHover" />
      </form>

      <div className="TaskContainer">
        <div className="head">
          <h1 className="ListHeader">
            <i>Tasks</i>
          </h1>
          <div className="buttonContainer">
            <button
              id="clearCompletedBtn"
              onClick={() => {
                clearCompleted();
              }}
            >
              clear Completed
            </button>
            <button
              id="clearAllBtn"
              onClick={() => {
                clearAll();
              }}
            >
              clear all
            </button>
          </div>
        </div>

        <TasksList tasks={tasks} deleteTask={deleteTask} toggleStatus={toggleStatus} />
      </div>
    </div>
  );
}

export default App;
