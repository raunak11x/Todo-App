import { useState } from "react";
import "./components/todo.css";

export const TodoApp = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== "") {
            const newTodo = {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
            };
            setTodos([...todos, newTodo]);
            setInputValue("");
        }
    };

    const handleDelete = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const handleToggle = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const handleClearAll = () => {
        setTodos([]);
    };

    return (
        <section className="todo-container">
            <header className="header">
                <h1>Todo List</h1>
            </header>
            <section className="form">
                <form onSubmit={handleSubmit}>
                    <div>
                        <input
                            type="text"
                            className="todo-input"
                            autoComplete="off"
                            placeholder="Add a new task..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                    </div>
                    <div>
                        <button type="submit" className="todo-btn">
                            Add Task
                        </button>
                    </div>
                </form>
            </section>
            <div className="myUnOrdList">
                {todos.length > 0 && (
                    <ul className="todo-list">
                        {todos.map((todo) => (
                            <li key={todo.id} className="todo-item">
                                <span
                                    className={
                                        todo.completed ? "checkList" : "notCheckList"
                                    }
                                >
                                    {todo.text}
                                </span>
                                <button
                                    className="check-btn"
                                    onClick={() => handleToggle(todo.id)}
                                    aria-label="Toggle complete"
                                >
                                    {todo.completed ? "✓" : "○"}
                                </button>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(todo.id)}
                                    aria-label="Delete task"
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            {todos.length > 0 && (
                <button className="clear-btn" onClick={handleClearAll}>
                    Clear All
                </button>
            )}
        </section>
    );
};