const FILTER_OPTIONS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
];

/**
 * Filter bar for switching between All, Pending, and Completed tasks.
 */
const TodoFilterBar = ({
  activeFilter,
  onFilterChange,
  counts,
  onClearCompleted,
}) => {
  return (
    <div className="todo-toolbar">
      <div className="filter-pills" role="tablist" aria-label="Filter tasks by status">
        {FILTER_OPTIONS.map(({ key, label }) => {
          const isActive = activeFilter === key;
          const count = counts[key];

          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? "filter-pill--active" : ""}`}
              onClick={() => onFilterChange(key)}
            >
              <span>{label}</span>
              <span className="filter-pill__count">{count}</span>
            </button>
          );
        })}
      </div>

      {counts.completed > 0 && (
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onClearCompleted}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
};

export default TodoFilterBar;
