import React from "react";
import { Task } from "../../types";

interface TaskListProps {
tasks: Task[];
updateStatus: (id: number, status: Task["status"]) => void;
deleteTask: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, updateStatus, deleteTask }) => {
return (
<div>
{tasks.map((task) => (
<div key={task.id}>
<h3>{task.title}</h3>
<p>{task.description}</p>
<p>Status: {task.status}</p>
<p>Priority: {task.priority}</p>
<button onClick={() => updateStatus(task.id, "todo")}>Todo</button>
<button onClick={() => updateStatus(task.id, "in-progress")}>In-Progress</button>
<button onClick={() => updateStatus(task.id, "done")}>Done</button>
<button onClick={() => deleteTask(task.id)}>Delete</button>
</div>
))}
</div>
);
};

export default TaskList;