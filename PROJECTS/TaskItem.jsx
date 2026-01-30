function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <li style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "6px",
      margin: "5px 0",
      backgroundColor: "gold",
      borderRadius: "4px"
    }}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          style={{ marginRight: "10px" }}
        />
        <span style={{ 
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "black"
        }}>
          {task.text}
        </span>
      </div>
      <button 
        onClick={() => deleteTask(task.id)}
        style={{ 
          background: "black", 
          color: "white", 
          border: "none", 
          borderRadius: "4px", 
          padding: "5px 10px",
          cursor: "pointer"
        }}
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;