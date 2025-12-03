import { Task } from "../types";

export const filterTasks = (
tasks: Task[],
status?: string,
priority?: string,
search?: string
) => {
return tasks.filter(task => {
const matchesStatus = status ? task.status === status : true;
const matchesPriority = priority ? task.priority === priority : true;
const matchesSearch = search ? task.title.toLowerCase().includes(search.toLowerCase()) : true;
return matchesStatus && matchesPriority && matchesSearch;
});
};