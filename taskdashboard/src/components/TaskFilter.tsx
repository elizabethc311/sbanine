import React from "react";

interface TaskFilterProps {
setStatusFilter: (status: string) => void;
setPriorityFilter: (priority: string) => void;
setSearch: (search: string) => void;
}

const TaskFilter: React.FC<TaskFilterProps> = ({
setStatusFilter,
setPriorityFilter,
setSearch,
}) => {
return (
<div style={{ marginBottom: "10px" }}>
<select onChange={(e) => setStatusFilter(e.target.value)}>
<option value="">All Status</option>
<option value="todo">Todo</option>
<option value="in-progress">In-Progress</option>
<option value="done">Done</option>
</select>

<select onChange={(e) => setPriorityFilter(e.target.value)} style={{ marginLeft: "5px" }}>
<option value="">All Priority</option>
<option value="low">Low</option>
<option value="medium">Medium</option>
<option value="high">High</option>
</select>

<input
type="text"
placeholder="Search..."
onChange={(e) => setSearch(e.target.value)}
style={{ marginLeft: "5px" }}
/>
</div>
);
};

export default TaskFilter;