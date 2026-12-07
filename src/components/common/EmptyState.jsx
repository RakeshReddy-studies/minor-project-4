/**
 * Reusable empty state displayed when lists or search results have no items.
 */
const EmptyState = ({ icon, title, description, actionLabel, onAction }) => {
  return (
    <div className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__description">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
