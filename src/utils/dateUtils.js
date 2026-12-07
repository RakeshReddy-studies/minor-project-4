/**
 * Formats an ISO timestamp string into a readable date and time label.
 * @param {string} isoString
 * @returns {string}
 */
export const formatTimestamp = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

/**
 * Formats a YYYY-MM-DD due date string and returns status metadata.
 * @param {string} dueDateString
 * @param {boolean} isCompleted
 * @returns {{ label: string, urgency: "overdue" | "today" | "upcoming" | "none" }}
 */
export const getDueDateInfo = (dueDateString, isCompleted) => {
  if (!dueDateString) {
    return { label: "No due date", urgency: "none" };
  }

  const [year, month, day] = dueDateString.split("-").map(Number);
  const dueDate = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(dueDate);

  if (isCompleted) {
    return { label: `Due ${formatted}`, urgency: "upcoming" };
  }

  if (dueDate.getTime() < today.getTime()) {
    return { label: `Overdue (${formatted})`, urgency: "overdue" };
  }

  if (dueDate.getTime() === today.getTime()) {
    return { label: `Due Today (${formatted})`, urgency: "today" };
  }

  return { label: `Due ${formatted}`, urgency: "upcoming" };
};
