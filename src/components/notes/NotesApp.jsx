import { useEffect, useState } from "react";
import SectionHeader from "../common/SectionHeader";
import EmptyState from "../common/EmptyState";
import NoteForm from "./NoteForm";
import NotesToolbar from "./NotesToolbar";
import NoteCard from "./NoteCard";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const NOTES_STORAGE_KEY = "focusdesk_notes_v1";

const INITIAL_SAMPLE_NOTES = [
  {
    id: "note-sample-1",
    title: "React Component Architecture",
    content:
      "Break UIs into small, reusable functional components. Pass data down with props and lift shared state only as high as needed.",
    category: "Study",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "note-sample-2",
    title: "ES6+ Array Methods Cheatsheet",
    content:
      "Use .map() to transform arrays for JSX rendering, .filter() for search and status filtering, and .find() to locate a specific item by ID.",
    category: "Ideas",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

const getInitialNotes = () => {
  const existingRaw = window.localStorage.getItem(NOTES_STORAGE_KEY);
  if (existingRaw === null) {
    return INITIAL_SAMPLE_NOTES;
  }
  return loadFromStorage(NOTES_STORAGE_KEY, []);
};

/**
 * Project 2: Notes App
 * Manages notes with creation, editing, deletion, search, category filtering, timestamps, and Local Storage.
 */
const NotesApp = ({ onNotesCountChange }) => {
  const [notes, setNotes] = useState(getInitialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [editingNoteId, setEditingNoteId] = useState(null);

  useEffect(() => {
    saveToStorage(NOTES_STORAGE_KEY, notes);
    if (onNotesCountChange) {
      onNotesCountChange(notes.length);
    }
  }, [notes, onNotesCountChange]);

  const editingNote = notes.find((note) => note.id === editingNoteId) || null;

  const handleSaveNote = ({ title, content, category }) => {
    const timestamp = new Date().toISOString();

    if (editingNoteId) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === editingNoteId
            ? { ...note, title, content, category, updatedAt: timestamp }
            : note
        )
      );
      setEditingNoteId(null);
      return;
    }

    const newNote = {
      id: `note-${Date.now()}`,
      title,
      content,
      category,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleEditRequest = (noteId) => {
    const found = notes.find((note) => note.id === noteId);
    if (!found) return;
    setEditingNoteId(found.id);
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
    if (editingNoteId === noteId) {
      setEditingNoteId(null);
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredNotes = notes.filter((note) => {
    const matchesCategory =
      activeCategory === "All" || note.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      note.title.toLowerCase().includes(normalizedQuery) ||
      note.content.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
  };

  return (
    <section className="app-card" aria-labelledby="notes-heading">
      <div id="notes-heading">
        <SectionHeader
          badgeText="Project 2"
          title="Notes App"
          subtitle="Capture organized notes with categories, instant search, and automatic timestamps."
          metaLabel={`${notes.length} ${notes.length === 1 ? "Note" : "Notes"}`}
        />
      </div>

      <NoteForm
        editingNote={editingNote}
        onSaveNote={handleSaveNote}
        onCancelEdit={() => setEditingNoteId(null)}
      />

      <NotesToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        notes={notes}
      />

      {filteredNotes.length === 0 ? (
        <EmptyState
          icon="✎"
          title={
            notes.length === 0
              ? "No notes created yet"
              : "No matching notes found"
          }
          description={
            notes.length === 0
              ? "Use the editor above to write your first note."
              : "Try clearing your search query or choosing another category."
          }
          actionLabel={
            searchQuery || activeCategory !== "All"
              ? "Reset Filters"
              : undefined
          }
          onAction={
            searchQuery || activeCategory !== "All"
              ? handleResetFilters
              : undefined
          }
        />
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              isBeingEdited={note.id === editingNoteId}
              onEdit={handleEditRequest}
              onDelete={handleDeleteNote}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default NotesApp;
