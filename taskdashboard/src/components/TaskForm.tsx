import React, { useState } from "react";
import { Task } from "../../types";

interface TaskFormProps {
addTask: (task: Task) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ addTask }) => {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [priority, setPriority] = useState<"low" | "medium" | "high">("low");

const handleSubmit = (e: React.FormEvent) => {
e.preventDefault();
if (!title) return alert("Title is required");

const newTask: Task = {
id: Date.now(),
title,
description,
status: "todo",
priority,
};
addTask(newTask);
setTitle("");
setDescription("");
setPriority("low");
};

return (
<form onSubmit={handleSubmit}>
<input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
<textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
<select value={priority} onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}>
<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>
</select>
<button type="submit">Add Task</button>
</form>
);
};

export default TaskForm;