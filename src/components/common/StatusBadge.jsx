/**
 * Reusable pill badge for task statuses, note categories, and counts.
 */
const StatusBadge = ({ label, variant = "neutral" }) => {
  return <span className={`status-badge status-badge--${variant}`}>{label}</span>;
};

export default StatusBadge;
