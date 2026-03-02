import type { MouseEventHandler } from 'react';

export type ExpandButtonProp = {
  isExtended: boolean;
  toggleExtended: MouseEventHandler;
};
export type Task = {
  task: string;
  status: boolean;
  isExtended: boolean;
};
export type TaskCardProp = {
  index: number;
  status: boolean;
  content: string;
  deleteTask: (index: number) => void;
  toggleStatus: (index: number) => void;
};

export type TasksListProp = {
  tasks: Task[];
  deleteTask: (index: number) => void;
  toggleStatus: (index: number) => void;
};
