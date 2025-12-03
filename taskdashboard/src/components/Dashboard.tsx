import React, { useState } from "react";
import TaskForm from "../TaskForm/TaskForm";
import TaskList from "../TaskList/TaskList";
import { Task } from "../../types";

const Dashboard: React.FC = () => {
const [tasks, setTasks] = useState<Task[]>([]);

const addTask = (task: Task) => setTasks([...tasks, task]);
const updateStatus = (id: number, status: Task["status"]) =>
setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
const deleteTask = (id: number) => setTasks(tasks.filter((t) => t.id !== id));

return (
<div>
<h1>Task Dashboard</h1>
<TaskForm addTask={addTask} />
<TaskList tasks={tasks} updateStatus={updateStatus} deleteTask={deleteTask} />
</div>
);
};

export default Dashboard;