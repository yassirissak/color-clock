# Color Clock (React + Vite)

This project is a simple dynamic digital clock built with React and Vite.
It displays the current date and time and updates every second.

## Project structure

- `src/main.jsx`: Entry point that mounts the React app.
- `src/App.jsx`: Clock component logic and JSX.
- `src/App.css`: Styles for the clock layout and color theme.
- `src/index.css`: Global styles and resets.

## Tech used

- React
- Vite
- `date-fns` for date/time formatting

## Run the project

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

## Notes for new developers

- The clock state is stored in `App.jsx` with `useState`.
- A `setInterval` inside `useEffect` updates the time every second.
- The `format` function from `date-fns` renders a readable date-time string.

## Version control

If this folder is not yet a Git repository:

```bash
git init
git add .
git commit -m "Create React clock app with date-fns formatting"
```

Example meaningful commit messages:

- `Build live clock component with date-fns`
- `Style clock card with gradient background`
- `Document setup and project structure in README`
