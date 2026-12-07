# FocusDesk — To-Do App & Notes App in React

**Web Development – Week 04 Minor Project**

## Project Overview

FocusDesk is a responsive React.js web application that brings together **Project 1: To-Do App** and **Project 2: Notes App** inside one clean, component-based workspace. Users can switch between a side-by-side Split Workspace, a dedicated To-Do view, or a dedicated Notes view while keeping all data persisted automatically in the browser's Local Storage.

---

## Features Implemented

### Project 1: To-Do App
- **Add New Tasks:** Create tasks with required title validation and optional due dates.
- **Mark Completed / Pending:** Toggle completion status with accessible checkboxes and instant UI feedback.
- **Display Task Status:** Each task clearly shows a `Completed` or `Pending` status badge alongside a live completion progress bar.
- **Edit Existing Tasks:** Inline editing for updating both task titles and due dates.
- **Delete Tasks & Clear Completed:** Remove individual tasks or clear all completed tasks in one click.
- **Bonus — Task Filtering:** Filter tasks by `All`, `Pending`, or `Completed` with live counts.
- **Bonus — Due Dates:** Visual indicators for overdue tasks, tasks due today, and upcoming dates.
- **Bonus — Local Storage Integration:** Tasks persist across browser reloads automatically.

### Project 2: Notes App
- **Create New Notes:** Add notes with a title, body content, and category.
- **Edit Notes:** Load any existing note into the editor to update its title, category, or content.
- **Delete Notes:** Remove notes cleanly, including resetting the editor if the active note is deleted.
- **Organized Card Layout:** Responsive grid layout for browsing all notes clearly on mobile and desktop screens.
- **Bonus — Search Notes:** Real-time search across both note titles and content.
- **Bonus — Categorize Notes:** Assign categories (`General`, `Study`, `Work`, `Personal`, `Ideas`) and filter notes by category.
- **Bonus — Note Timestamps:** Displays formatted creation timestamps and automatically updates to show the last edited time.
- **Bonus — Local Storage Integration:** Notes persist across browser reloads automatically.

### Workspace & UI Features
- **Responsive Design:** Adapts cleanly between desktop split-screen and mobile stacked views.
- **Light & Dark Theme Toggle:** Persisted theme preference using `useEffect` and Local Storage.

---

## Technologies Used

- **React 18** (Functional Components, JSX, Props, `useState`, `useEffect`, Event Handling, Conditional Rendering, List Rendering with `.map()`, Component Reusability)
- **JavaScript (ES6+)** (Arrow Functions, Template Literals, Destructuring, Spread Operator, `let` & `const`, `.map()`, `.filter()`, `.find()`, Immutable Object Manipulation)
- **Vite** (Fast development server & production bundler)
- **CSS3** (CSS Custom Properties, Flexbox, CSS Grid, Responsive Media Queries)

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── assets/
    │   └── logo.svg
    ├── components/
    │   ├── common/
    │   │   ├── EmptyState.jsx
    │   │   ├── SectionHeader.jsx
    │   │   └── StatusBadge.jsx
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   └── Navbar.jsx
    │   ├── notes/
    │   │   ├── NoteCard.jsx
    │   │   ├── NoteForm.jsx
    │   │   ├── NotesApp.jsx
    │   │   └── NotesToolbar.jsx
    │   └── todo/
    │       ├── TodoApp.jsx
    │       ├── TodoFilterBar.jsx
    │       ├── TodoForm.jsx
    │       ├── TodoItem.jsx
    │       └── TodoSummary.jsx
    ├── styles/
    │   ├── layout.css
    │   ├── notes.css
    │   └── todo.css
    ├── utils/
    │   ├── dateUtils.js
    │   └── storage.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## Setup Instructions

1. **Prerequisites:** Ensure [Node.js](https://nodejs.org/) (v18 or higher) and `npm` are installed on your machine.
2. **Clone or open the project folder:**
   ```bash
   git clone https://github.com/RakeshReddy-studies/minor-project-4.git
   cd minor-project-4
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
5. **Open in browser:** Visit the local URL printed in your terminal (typically `http://localhost:5173`).
6. **Build for production (optional):**
   ```bash
   npm run build
   ```

---

## Screenshots (Optional)

- Add screenshots of the Split Workspace, To-Do App, and Notes App here after running `npm run dev`.
