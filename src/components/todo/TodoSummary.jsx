/**
 * Progress summary bar showing completion percentage and task metrics.
 */
const TodoSummary = ({ totalCount, completedCount, pendingCount }) => {
  const completionRate =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="todo-summary">
      <div className="todo-summary__labels">
        <span className="todo-summary__text">
          {`${completedCount} of ${totalCount} ${
            totalCount === 1 ? "task" : "tasks"
          } completed (${pendingCount} pending)`}
        </span>
        <span className="todo-summary__percent">{`${completionRate}%`}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={completionRate}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-track__fill"
          style={{ width: `${completionRate}%` }}
        />
      </div>
    </div>
  );
};

export default TodoSummary;
