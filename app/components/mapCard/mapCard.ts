import { Task, TaskStatus } from "@/stores/tasksStore";

export interface TaskCardDto {
  item: Task;
}

export interface TaskCardViewModel {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export const mapDataCard = ({ item }: TaskCardDto): TaskCardViewModel => ({
  id: item.id,
  title: item.title,
  description: item.description,
  status: item.status,
  dueDate: item.dueDate,
});
