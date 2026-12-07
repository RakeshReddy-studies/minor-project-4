import { useState } from "react";

/**
 * Form component for adding a new task with an optional due date.
 */
const TodoForm = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Please enter a task title before adding.");
      return;
    }

    onAddTask({
      title: trimmedTitle,
      dueDate,
    });

    setTitle("");
    setDueDate("");
    setError("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <div className="todo-form__fields">
        <div className="form-group form-group--grow">
          <label htmlFor="todo-title-input" className="sr-only">
            Task description
          </label>
          <input
            id="todo-title-input"
            type="text"
            className={`input ${error ? "input--error" : ""}`}
            placeholder="Add a daily activity or task..."
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="todo-date-input" className="sr-only">
            Due date
          </label>
          <input
            id="todo-date-input"
            type="date"
            className="input input--date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            title="Optional due date"
          />
        </div>

        <button type="submit" className="btn btn--primary">
          Add Task
        </button>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
};

export default TodoForm;
