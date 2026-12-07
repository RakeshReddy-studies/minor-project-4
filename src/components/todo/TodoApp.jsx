import { useEffect, useState } from "react";
import SectionHeader from "../common/SectionHeader";
import EmptyState from "../common/EmptyState";
import TodoForm from "./TodoForm";
import TodoFilterBar from "./TodoFilterBar";
import TodoItem from "./TodoItem";
import TodoSummary from "./TodoSummary";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const TODOS_STORAGE_KEY = "focusdesk_todos_v1";

const getTodayOffsetISO = (daysOffset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split("T")[0];
};

const INITIAL_SAMPLE_TASKS = [
  {
    id: "task-sample-1",
    title: "Review React Hooks (useState & useEffect)",
    completed: true,
    dueDate: getTodayOffsetISO(0),
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-sample-2",
    title: "Build reusable To-Do & Notes components",
    completed: false,
    dueDate: getTodayOffsetISO(1),
    createdAt: new Date().toISOString(),
  },
  {
    id: "task-sample-3",
    title: "Test responsive layout on mobile & push to GitHub",
    completed: false,
    dueDate: getTodayOffsetISO(3),
    createdAt: new Date().toISOString(),
  },
];

const getInitialTasks = () => {
  const existingRaw = window.localStorage.getItem(TODOS_STORAGE_KEY);
  if (existingRaw === null) {
    return INITIAL_SAMPLE_TASKS;
  }
  return loadFromStorage(TODOS_STORAGE_KEY, []);
};

/**
 * Project 1: To-Do App
 * Manages tasks with CRUD operations, status tracking, filtering, due dates, and Local Storage.
 */
const TodoApp = ({ onTasksCountChange }) => {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    saveToStorage(TODOS_STORAGE_KEY, tasks);
    if (onTasksCountChange) {
      const pendingTotal = tasks.filter((task) => !task.completed).length;
      onTasksCountChange(pendingTotal);
    }
  }, [tasks, onTasksCountChange]);

  const handleAddTask = ({ title, dueDate }) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      completed: false,
      dueDate,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const handleToggleComplete = (taskId) => {
    const targetTask = tasks.find((task) => task.id === taskId);
    if (!targetTask) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !targetTask.completed }
          : task
      )
    );
  };

  const handleUpdateTask = (taskId, updatedFields) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedFields } : task
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleClearCompleted = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  const filterCounts = {
    all: tasks.length,
    pending: pendingCount,
    completed: completedCount,
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <section className="app-card" aria-labelledby="todo-heading">
      <div id="todo-heading">
        <SectionHeader
          badgeText="Project 1"
          title="To-Do App"
          subtitle="Organize daily activities with due dates, live status tracking, and instant filtering."
          metaLabel={`${tasks.length} Total`}
        />
      </div>

      <TodoForm onAddTask={handleAddTask} />

      <TodoSummary
        totalCount={tasks.length}
        completedCount={completedCount}
        pendingCount={pendingCount}
      />

      <TodoFilterBar
        activeFilter={filter}
        onFilterChange={setFilter}
        counts={filterCounts}
        onClearCompleted={handleClearCompleted}
      />

      {filteredTasks.length === 0 ? (
        <EmptyState
          icon="✓"
          title={
            tasks.length === 0
              ? "No tasks yet"
              : `No ${filter} tasks found`
          }
          description={
            tasks.length === 0
              ? "Add your first task above to start tracking your daily schedule."
              : "Try switching the status filter or add a new task."
          }
          actionLabel={filter !== "all" ? "Show All Tasks" : undefined}
          onAction={filter !== "all" ? () => setFilter("all") : undefined}
        />
      ) : (
        <ul className="todo-list">
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default TodoApp;
