import { useEffect, useState } from "react";

export const NOTE_CATEGORIES = ["General", "Study", "Work", "Personal", "Ideas"];

/**
 * Form component for creating a new note or editing an existing note.
 */
const NoteForm = ({ editingNote, onSaveNote, onCancelEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category || "General");
      setError("");
    } else {
      setTitle("");
      setContent("");
      setCategory("General");
      setError("");
    }
  }, [editingNote]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      setError("Both a note title and content are required.");
      return;
    }

    onSaveNote({
      title: trimmedTitle,
      content: trimmedContent,
      category,
    });

    if (!editingNote) {
      setTitle("");
      setContent("");
      setCategory("General");
    }
    setError("");
  };

  return (
    <form
      className={`note-form ${editingNote ? "note-form--editing" : ""}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {editingNote && (
        <div className="note-form__banner">
          <span>{`Editing "${editingNote.title}"`}</span>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onCancelEdit}
          >
            Cancel Edit
          </button>
        </div>
      )}

      <div className="note-form__row">
        <div className="form-group form-group--grow">
          <label htmlFor="note-title-input" className="field-label">
            Title
          </label>
          <input
            id="note-title-input"
            type="text"
            className={`input ${error && !title.trim() ? "input--error" : ""}`}
            placeholder="Note title..."
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="note-category-select" className="field-label">
            Category
          </label>
          <select
            id="note-category-select"
            className="input select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {NOTE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="note-content-input" className="field-label">
          Content
        </label>
        <textarea
          id="note-content-input"
          className={`input textarea ${error && !content.trim() ? "input--error" : ""}`}
          rows={3}
          placeholder="Write down ideas, study summaries, or meeting notes..."
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
            if (error) setError("");
          }}
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="note-form__actions">
        <button type="submit" className="btn btn--primary">
          {editingNote ? "Update Note" : "Create Note"}
        </button>
        {editingNote && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
