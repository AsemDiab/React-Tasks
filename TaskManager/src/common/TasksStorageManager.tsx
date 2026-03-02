import type { Task } from "../global/Task";

export class TasksStorageManager {
  static store(key: string, tasks: Task[]) {
    try {
      localStorage.setItem(key, JSON.stringify(tasks));
    } catch {
      console.log("storing Tasks field");
    }
  }
  static load(key: string): Task[] {
    try {
      const tasks = JSON.parse(
        (localStorage.getItem(key) as string) ?? JSON.stringify([]),
      );
      return tasks;
    } catch {
      return [];
    }
  }
}
