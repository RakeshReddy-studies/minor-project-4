import StatusBadge from "../common/StatusBadge";
import { formatTimestamp } from "../../utils/dateUtils";

const CATEGORY_VARIANT_MAP = {
  General: "neutral",
  Study: "accent",
  Work: "info",
  Personal: "success",
  Ideas: "warning",
};

/**
 * Displays a single note card with category badge, timestamps, edit, and delete controls.
 */
const NoteCard = ({ note, isBeingEdited, onEdit, onDelete }) => {
  const { id, title, content, category, createdAt, updatedAt } = note;
  const badgeVariant = CATEGORY_VARIANT_MAP[category] || "neutral";
  const wasEdited = Boolean(updatedAt && updatedAt !== createdAt);

  return (
    <article
      className={`note-card ${isBeingEdited ? "note-card--editing" : ""}`}
    >
      <div className="note-card__header">
        <StatusBadge label={category} variant={badgeVariant} />
        <div className="note-card__actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onEdit(id)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn--danger-ghost btn--sm"
            onClick={() => onDelete(id)}
          >
            Delete
          </button>
        </div>
      </div>

      <h3 className="note-card__title">{title}</h3>
      <p className="note-card__content">{content}</p>

      <footer className="note-card__footer">
        <time className="note-card__timestamp" dateTime={updatedAt || createdAt}>
          {wasEdited
            ? `Updated ${formatTimestamp(updatedAt)}`
            : `Created ${formatTimestamp(createdAt)}`}
        </time>
      </footer>
    </article>
  );
};

export default NoteCard;
