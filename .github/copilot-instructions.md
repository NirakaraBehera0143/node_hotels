# Copilot Instructions for `node_tutorial`

## Project Overview
- This is a simple Node.js tutorial project using Express (v5.x) and Nodemon for development.
- The main entry point is `index.js` (see `package.json`), but current code is in `server.js`.
- The project is intended for learning and experimentation, not production.

## File Structure
- `server.js`: Contains example code for basic JavaScript functions and logging. No server or Express usage yet.
- `package.json`: Defines dependencies (`express`, `nodemon`) and scripts (`start`, `dev`).

## Developer Workflows
- **Start the app:**
  - `npm start` runs `node index.js` (note: `server.js` is not referenced by default).
  - `npm run dev` runs `nodemon index.js` for auto-reloading (again, `server.js` is not referenced).
  - To run `server.js` directly: `node server.js` or `nodemon server.js`.
- **Testing:**
  - No tests are defined. The `test` script is a placeholder.
- **Debugging:**
  - Use `console.log` for debugging. No advanced tooling or conventions present.

## Patterns & Conventions
- Multiple styles of function declaration are shown in comments in `server.js` (classic, function expression, arrow function).
- No use of Express or routing yet, despite being listed as a dependency.
- No custom configuration, environment files, or advanced patterns.

## Integration Points
- No external APIs, databases, or cross-component communication implemented.
- Express is installed but not used in code yet.

## Recommendations for AI Agents
- If adding server functionality, use Express and follow Node.js best practices for routing and middleware.
- Update `package.json` scripts to reference the correct entry file if switching from `index.js` to `server.js`.
- Keep code simple and readable; this is a learning project.
- Reference `server.js` for examples of function declaration styles.

## Example: Adding an Express Server
```js
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello World!'));
app.listen(3000, () => console.log('Server running on port 3000'));
```

---
_If any section is unclear or missing, please provide feedback to improve these instructions._
