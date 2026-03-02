export type Task = { task: string; status: boolean; isExtended: boolean };
// class TaskManager {
//   private tasks: Task[];
//   private key: string = "tasks";
//   constructor() {
//     this.tasks = TasksStorageManager.load(this.key);
//   }
//   addTask(task: string) {
//     this.tasks.push({ task, status: false, isExtended: false });
//     TasksStorageManager.store(this.key, this.tasks);
//   }

//   deleteTask(index: number) {
//     if (index > -1) {
//       this.tasks.splice(index, 1);
//       TasksStorageManager.store(this.key, [...this.tasks]);
//     }
//   }

//   toggleStatus(index: number) {
//     if (index > -1) {
//       this.tasks[index].status = !this.tasks[index].status;
//       TasksStorageManager.store(this.key, [...this.tasks]);
//     }
//   }

//   toggleExtended(index: number) {
//     if (index > -1) {
//       this.tasks[index].isExtended = !this.tasks[index].isExtended;
//       TasksStorageManager.store(this.key, [...this.tasks]);
//     }
//   }

//   getTasks(): Task[] {
//     return this.tasks;
//   }
//   clearCompleted() {
//     console.log(this.tasks);
//     this.tasks = this.tasks.filter((task) => !task.status);
//     TasksStorageManager.store(this.key, [...this.tasks]);
//   }

//   clearAll() {
//     this.tasks = [];
//     TasksStorageManager.store(this.key, [...this.tasks]);
//   }
// }

export class TasksStorageManager {
  constructor() {}

  static store(key: string, tasks: Task[]) {
    localStorage.setItem(key, JSON.stringify(tasks));
  }
  static load(key: string): Task[] {
    return JSON.parse(
      (localStorage.getItem(key) as string) ?? JSON.stringify([]),
    ) as Task[];
  }
}
