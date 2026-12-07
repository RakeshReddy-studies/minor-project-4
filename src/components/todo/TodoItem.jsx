import { useState } from "react";
import StatusBadge from "../common/StatusBadge";
import { getDueDateInfo } from "../../utils/dateUtils";

/**
 * Renders an individual task with completion toggle, status badge, inline editing, and deletion.
 */
const TodoItem = ({ task, onToggleComplete, onUpdateTask, onDeleteTask }) => {
  const { id, title, completed, dueDate } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const [draftDueDate, setDraftDueDate] = useState(dueDate || "");
  const [editError, setEditError] = useState("");

  const dueDateInfo = getDueDateInfo(dueDate, completed);

  const handleStartEdit = () => {
    setDraftTitle(title);
    setDraftDueDate(dueDate || "");
    setEditError("");
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftTitle(title);
    setDraftDueDate(dueDate || "");
    setEditError("");
    setIsEditing(false);
  };

  const handleSaveEdit = (event) => {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError("Task title cannot be empty.");
      return;
    }

    onUpdateTask(id, {
      title: trimmed,
      dueDate: draftDueDate,
    });
    setIsEditing(false);
    setEditError("");
  };

  return (
    <li className={`todo-item ${completed ? "todo-item--completed" : ""}`}>
      {isEditing ? (
        <form className="todo-item__edit-form" onSubmit={handleSaveEdit}>
          <div className="todo-item__edit-inputs">
            <input
              type="text"
              className={`input input--sm ${editError ? "input--error" : ""}`}
              value={draftTitle}
              onChange={(event) => {
                setDraftTitle(event.target.value);
                if (editError) setEditError("");
              }}
              aria-label="Edit task title"
              autoFocus
            />
            <input
              type="date"
              className="input input--sm input--date"
              value={draftDueDate}
              onChange={(event) => setDraftDueDate(event.target.value)}
              aria-label="Edit due date"
            />
          </div>
          {editError && (
            <p className="form-error" role="alert">
              {editError}
            </p>
          )}
          <div className="todo-item__edit-actions">
            <button type="submit" className="btn btn--primary btn--sm">
              Save
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="todo-item__main">
            <label className="todo-checkbox">
              <input
                type="checkbox"
                checked={completed}
                onChange={() => onToggleComplete(id)}
                aria-label={`Mark "${title}" as ${completed ? "pending" : "completed"}`}
              />
              <span className="todo-checkbox__box" aria-hidden="true" />
            </label>

            <div className="todo-item__content">
              <p className="todo-item__title">{title}</p>
              <div className="todo-item__meta">
                <StatusBadge
                  label={completed ? "Completed" : "Pending"}
                  variant={completed ? "success" : "warning"}
                />
                {dueDate && (
                  <span className={`due-pill due-pill--${dueDateInfo.urgency}`}>
                    {dueDateInfo.label}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="todo-item__actions">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={handleStartEdit}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn--danger-ghost btn--sm"
              onClick={() => onDeleteTask(id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
