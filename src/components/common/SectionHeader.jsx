import StatusBadge from "./StatusBadge";

/**
 * Reusable header block shared across the To-Do App and Notes App sections.
 */
const SectionHeader = ({ badgeText, title, subtitle, metaLabel }) => {
  return (
    <header className="section-header">
      <div className="section-header__top">
        <StatusBadge label={badgeText} variant="accent" />
        {metaLabel && <span className="section-header__meta">{metaLabel}</span>}
      </div>
      <h2 className="section-header__title">{title}</h2>
      <p className="section-header__subtitle">{subtitle}</p>
    </header>
  );
};

export default SectionHeader;
