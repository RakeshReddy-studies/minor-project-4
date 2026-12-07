import logo from "../../assets/logo.svg";

const NAV_TABS = [
  { id: "split", label: "Split Workspace" },
  { id: "todo", label: "Project 1: To-Do App" },
  { id: "notes", label: "Project 2: Notes App" },
];

/**
 * Top navigation bar with project view switcher, live counters, and theme toggle.
 */
const Navbar = ({
  activeView,
  onSelectView,
  pendingCount,
  notesCount,
  theme,
  onToggleTheme,
}) => {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <img src={logo} alt="FocusDesk logo" className="navbar__logo" />
          <div>
            <h1 className="navbar__title">FocusDesk</h1>
            <p className="navbar__subtitle">Week 04 Minor Project • React.js</p>
          </div>
        </div>

        <nav className="navbar__tabs" aria-label="Application switcher">
          {NAV_TABS.map((tab) => {
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${isActive ? "nav-tab--active" : ""}`}
                onClick={() => onSelectView(tab.id)}
                aria-current={isActive ? "page" : undefined}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__stats" aria-label="Workspace summary">
            <span className="stat-chip">
              <span className="stat-chip__dot stat-chip__dot--pending" />
              {`${pendingCount} Pending`}
            </span>
            <span className="stat-chip">
              <span className="stat-chip__dot stat-chip__dot--notes" />
              {`${notesCount} ${notesCount === 1 ? "Note" : "Notes"}`}
            </span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
