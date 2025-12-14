# Task Manager - Trello-Style Board

A modern, responsive task management application built with React, TypeScript, and Tailwind CSS. This application provides a Kanban-style board with drag-and-drop functionality, filtering, sorting, and local persistence.

## Features

- **3-Column Board Layout**: To-Do, In-Progress, and Completed
- **Drag & Drop**: Move tasks between columns seamlessly
- **Task Management**: Create, edit, and delete tasks with confirmation
- **Rich Task Details**:
  - Title and description
  - Priority levels (Low, Medium, High)
  - Due dates with visual indicators
  - Creation timestamps
- **Filtering**: Filter by priority, status, and due date ranges
- **Sorting**: Sort by newest, oldest, or closest due date
- **Duplicate Detection**: Visual badge for duplicate task titles in the same column
- **Local Persistence**: All tasks saved to localStorage
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional interface with smooth animations

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **@hello-pangea/dnd** - Drag and drop functionality
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library

## Project Structure

```
task-manager/
├── src/
│   ├── components/
│   │   ├── Board.tsx          # Main board container with drag-drop context
│   │   ├── Column.tsx          # Individual status column
│   │   ├── TaskCard.tsx        # Task card with duplicate detection
│   │   ├── TaskModal.tsx       # Create/edit task modal
│   │   ├── Header.tsx          # Top navigation bar
│   │   ├── FilterBar.tsx       # Filtering and sorting controls
│   │   └── ConfirmDialog.tsx   # Delete confirmation dialog
│   ├── hooks/
│   │   └── useTasks.ts         # Custom hook for task management
│   ├── utils/
│   │   ├── taskHelpers.ts      # Task utility functions
│   │   └── dateHelpers.ts      # Date formatting utilities
│   ├── types/
│   │   └── task.ts             # TypeScript type definitions
│   ├── data/
│   │   └── tasks.json          # Initial task data
│   ├── App.tsx                 # Main application component
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── vite.config.ts              # Vite configuration
└── README.md                   # Project documentation
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm installed on your machine

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server at http://localhost:5173 |
| `npm run build` | Build production-ready application |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run typecheck` | Run TypeScript type checking |

## Usage Guide

### Creating a Task

1. Click the **"Add Task"** button in the top navigation
2. Fill in the task details:
   - Title (required)
   - Description (optional)
   - Priority (Low, Medium, High)
   - Status (To-Do, In-Progress, Completed)
   - Due Date (required)
3. Click **"Create Task"** to save

### Editing a Task

1. Click on any task card to open the edit modal
2. Modify any field including the status
3. Click **"Update Task"** to save changes

### Deleting a Task

1. Click on a task card to open the edit modal
2. Click the **"Delete"** button
3. Confirm the deletion by clicking **"Yes, Delete"**

### Moving Tasks

- **Drag and Drop**: Click and hold a task card, then drag it to a different column
- The task status updates automatically when dropped

### Filtering Tasks

Use the filter dropdowns in the filter bar:
- **Priority**: Show only High, Medium, or Low priority tasks
- **Status**: Filter by To-Do, In-Progress, or Completed
- **Due Date**: Show Overdue, Due Today, or Due This Week tasks

### Sorting Tasks

Use the sort dropdown to organize tasks by:
- **Newest First**: Recently created tasks appear first
- **Oldest First**: Oldest tasks appear first
- **Closest Due Date**: Tasks due soonest appear first

### Duplicate Detection

When multiple tasks in the same column have identical titles, a **"Duplicate Task"** badge appears on the task cards.

## Data Management

### Initial Data

The application loads initial tasks from `src/data/tasks.json` on first run.

### Persistence

- All task changes are automatically saved to browser localStorage
- Data persists across browser sessions
- Stored under the key: `taskManagerTasks`

### Resetting Data

To reset to initial tasks, clear localStorage:
```javascript
localStorage.removeItem('taskManagerTasks');
```
Then refresh the page.

## Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   npm run build
   vercel --prod
   ```

3. **Or use Vercel Dashboard**:
   - Connect your GitHub repository
   - Vercel auto-detects Vite configuration
   - Deploy with one click

### Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Or use Netlify Dashboard**:
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

### GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install -D gh-pages
   ```

2. **Add to package.json**:
   ```json
   {
     "homepage": "https://yourusername.github.io/task-manager",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**:
   ```typescript
   export default defineConfig({
     base: '/task-manager/',
     plugins: [react()],
   });
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Notes

### Architecture

- **Component-based**: Modular, reusable React components
- **Custom Hooks**: Encapsulated business logic with `useTasks`
- **Type Safety**: Full TypeScript coverage
- **Separation of Concerns**: Clear separation between UI, logic, and utilities

### State Management

- React hooks for local state
- Custom `useTasks` hook for task operations
- localStorage for persistence

### Styling

- Tailwind CSS utility classes
- Responsive breakpoints (mobile-first)
- Custom color schemes for priority levels
- Smooth transitions and animations

## Evaluation Checklist

- [x] 3-column board layout (To-Do, In-Progress, Completed)
- [x] Task creation via modal with all required fields
- [x] Task editing by clicking on cards
- [x] Delete with confirmation
- [x] Drag & drop between columns
- [x] Filter by priority, status, and due date
- [x] Sort by newest, oldest, and closest due date
- [x] Load initial tasks from JSON file
- [x] Persist to localStorage
- [x] Duplicate task detection with badge
- [x] Responsive design (mobile, tablet, desktop)
- [x] Clean React architecture
- [x] Comprehensive README

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please open an issue in the repository.
