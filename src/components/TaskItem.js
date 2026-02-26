function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li
      style={{
        margin: "10px 0",
        padding: "10px",
        border: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "78%"
      }}
    >
      <span
        onClick={() => toggleTask(task.id)}
        style={{
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.title}
      </span>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;