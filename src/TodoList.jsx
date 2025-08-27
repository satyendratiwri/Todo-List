import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";
import "./TodoList.css";   // 👈 Import external CSS file

export default function TodoList() {
  let [todos, setTodos] = useState([{ task: "sample-test", id: uuidv4(), done: false }]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    if (newTodo.trim() === "") return;
    setTodos((prevTodos) => [...prevTodos, { task: newTodo, id: uuidv4(), done: false }]);
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  let upperCaseAll = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({ ...todo, task: todo.task.toUpperCase() }))
    );
  };

  let UpperCaseOne = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, task: todo.task.toUpperCase() } : todo
      )
    );
  };

  let toggleDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    );
  };

  let doneAll = () => {
    setTodos((prevTodos) => prevTodos.map((todo) => ({ ...todo, done: true })));
  };

  return (
    <div className="app-container">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="todo-box"
      >
        <h2 className="title">Todo List</h2>

        {/* Input Section */}
        <div className="input-section">
          <input
            className="task-input"
            placeholder="Add a task..."
            value={newTodo}
            onChange={updateTodoValue}
          />
          <button onClick={addNewTask} className="btn add-btn">
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          <AnimatePresence>
            {todos.map((todo) => (
              <motion.li
                key={todo.id}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="todo-item"
              >
                <span className={`task-text ${todo.done ? "done" : ""}`}>
                  {todo.task}
                </span>
                <div className="btn-group">
                  <button onClick={() => toggleDone(todo.id)} className="btn done-btn">
                    {todo.done ? "Undo" : "Done"}
                  </button>
                  <button onClick={() => UpperCaseOne(todo.id)} className="btn upper-btn">
                    Upper
                  </button>
                  <button onClick={() => deleteTodo(todo.id)} className="btn delete-btn">
                    Delete
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Footer Buttons */}
        <div className="footer-buttons">
          <button onClick={upperCaseAll} className="btn upper-btn">
            UpperCase All
          </button>
          <button onClick={doneAll} className="btn done-btn">
            Done All
          </button>
        </div>
      </motion.div>
    </div>
  );
}
