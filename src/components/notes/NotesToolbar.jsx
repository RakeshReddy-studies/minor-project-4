import { NOTE_CATEGORIES } from "./NoteForm";

/**
 * Search and category filter controls for browsing notes.
 */
const NotesToolbar = ({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  notes,
}) => {
  const categoriesWithAll = ["All", ...NOTE_CATEGORIES];

  return (
    <div className="notes-toolbar">
      <div className="search-box">
        <label htmlFor="notes-search-input" className="sr-only">
          Search notes
        </label>
        <input
          id="notes-search-input"
          type="search"
          className="input"
          placeholder="Search notes by title or content..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-box__clear"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>

      <div className="filter-pills" role="tablist" aria-label="Filter notes by category">
        {categoriesWithAll.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? notes.length
              : notes.filter((note) => note.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? "filter-pill--active" : ""}`}
              onClick={() => onCategoryChange(category)}
            >
              <span>{category}</span>
              <span className="filter-pill__count">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default NotesToolbar;
