import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import TodoApp from "./components/todo/TodoApp";
import NotesApp from "./components/notes/NotesApp";
import { loadFromStorage, saveToStorage } from "./utils/storage";

const THEME_STORAGE_KEY = "focusdesk_theme_v1";
const VIEW_STORAGE_KEY = "focusdesk_view_v1";

/**
 * Root application component coordinating navigation, theme persistence,
 * and Project 1 (To-Do App) + Project 2 (Notes App).
 */
const App = () => {
  const [activeView, setActiveView] = useState(() =>
    loadFromStorage(VIEW_STORAGE_KEY, "split")
  );
  const [theme, setTheme] = useState(() =>
    loadFromStorage(THEME_STORAGE_KEY, "light")
  );
  const [pendingCount, setPendingCount] = useState(() => {
    const savedTodos = loadFromStorage("focusdesk_todos_v1", null);
    return Array.isArray(savedTodos)
      ? savedTodos.filter((task) => !task.completed).length
      : 2;
  });
  const [notesCount, setNotesCount] = useState(() => {
    const savedNotes = loadFromStorage("focusdesk_notes_v1", null);
    return Array.isArray(savedNotes) ? savedNotes.length : 2;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveToStorage(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    saveToStorage(VIEW_STORAGE_KEY, activeView);
  }, [activeView]);

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleTasksCountChange = useCallback((count) => {
    setPendingCount(count);
  }, []);

  const handleNotesCountChange = useCallback((count) => {
    setNotesCount(count);
  }, []);

  const showTodo = activeView === "split" || activeView === "todo";
  const showNotes = activeView === "split" || activeView === "notes";

  return (
    <div className="app-shell">
      <Navbar
        activeView={activeView}
        onSelectView={setActiveView}
        pendingCount={pendingCount}
        notesCount={notesCount}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="main-container">
        <div
          className={`workspace-grid ${
            activeView === "split"
              ? "workspace-grid--split"
              : "workspace-grid--single"
          }`}
        >
          {showTodo && <TodoApp onTasksCountChange={handleTasksCountChange} />}
          {showNotes && <NotesApp onNotesCountChange={handleNotesCountChange} />}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
