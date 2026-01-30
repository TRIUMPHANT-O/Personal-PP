"use client"
import { useState } from "react";

function TaskForm({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px", color:"gold" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task"
        style={{ width: "40%", padding: "8px" , color:"gold"}}
      />
      <button type="submit" style={{ padding: "8px", marginLeft: "10px", color:"gold" }}>
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;