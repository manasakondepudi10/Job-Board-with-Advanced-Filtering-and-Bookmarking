# Job Board Application

This project is a **modern**, **client-side Job Board application** built with **React**.
It focuses on handling **real-world UI complexity** such as filtering, searching, sorting, pagination, and persistent user state — all without a backend.

The application is fully **Dockerized** and runs with a single command using **Docker Compose**.

---

## What This Project Does

- Displays a list of jobs from a local mock data source
- Allows users to:
    - Search jobs by title
    - Filter by job type, skills, and salary range
    - Sort jobs by salary (ascending / descending)
    - Switch between grid and list views
    - Navigate jobs using pagination
    - Bookmark jobs and persist them in local storage
- Provides a dedicated Tracker page to view bookmarked jobs

This project simulates the kind of data-heavy UI logic commonly found in job portals, dashboards, and e-commerce platforms.

---

## Core Features

### Job Listings

- Loads 20+ jobs from a local JSON file
- Each job card is uniquely identifiable using data-testid

### View Toggle

- Grid view and list view supported
- View state is reflected on the job list container

### Filters

- Job Type (Remote / Hybrid)
- Skills (multi-select)
- Salary range (interactive slider)
- One-click Clear All Filters

### Search

- Real-time search by job title
- Case-insensitive

### Sorting

- Salary: High → Low
- Salary: Low → High

### Pagination

- Client-side pagination
- 10 jobs per page
- Next / Previous navigation

### Bookmarking

- Jobs can be bookmarked from the job card
- Bookmark state persists using localStorage
- Visual indicator for bookmarked jobs

### Tracker Page

- Route: /tracker
- Displays only bookmarked jobs
- Reads directly from localStorage

---

## Tech Stack

- React (Vite)
- React Router
- react-select (skills multi-select)
- react-slider (salary range)
- Docker & Docker Compose
- Nginx (serving production build)

---

## Project Structure

```
job-board/
├── src/
│   ├── components/
│   │   └── JobCard.jsx
│   ├── pages/
│   │   ├── JobsPage.jsx
│   │   └── TrackerPage.jsx
│   ├── data/
│   │   └── mock-data.json
│   ├── App.jsx
│   └── index.css
├── public/
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── package.json
└── README.md
```

---

## Running the Project with Docker

### Prerequisites

- Docker
- Docker Compose

### Run the application

From the project root:
```
docker-compose up --build
```

### Access the app
```
http://localhost:3000
```

The container includes a health check to ensure the application is running correctly.

---

## Mock Data

- Location: `src/data/mock-data.json`
- Contains job and company data
- All filtering, sorting, and searching is performed on this local data

---

### Test-Friendly Design

The UI is built with testability in mind:
    - Consistent data-testid attributes
    - Deterministic rendering
    - Client-side logic only (no async backend dependencies)

This makes the project suitable for automated evaluation and testing.

---

## Notes

- This is a frontend-only application
- No backend or database is required
- All user state is handled client-side
- Bookmarks persist across reloads using browser storage
- React Router is configured to work correctly with direct routes like /tracker

---

## Purpose of the Project

This project demonstrates:
    - Complex UI state management in React
    - Practical filtering and sorting logic
    - Clean component-based architecture
    - Persistent client-side data handling
    - Production-ready Docker setup