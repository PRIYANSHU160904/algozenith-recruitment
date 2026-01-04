# EXPLANATION.md

## a) What I learned

### New concepts

- Encountered an hydration error when I naively added `<b>` tag inside `<option>` tag in the form.

### New tools

- Working with postgreSQL. Had experience with MySQL but had not used postgreSQL before.
- Render for backend and database hosting.

### Things I struggled with

- CORS errors after deployment due to incorrect API URLs.
- Database authentication issues caused by environment variable mismatches.

---

## b) Frontend

### Tech used

- React (Vite)
- HTML, CSS

### Why I chose it

Decided to stick with vanilla react instead of using some library for the form as it would unnecessarily add extra dependencies for a simple form.

### How the form works internally

- The form uses controlled inputs with React state.
- Basic client-side validation is performed before submission.
- On submit, the form data is sent as a JSON payload to the backend API.
- If validation fails, the relevant input is focused and an error message is shown.
- On successful submission, a success message is displayed.

---

## c) Backend

### API structure

- `POST /submit` — accepts form data and stores it in the database

### Data flow (request → response)

1. Frontend sends a POST request with form data.
2. Backend validates required fields and domain values.
3. If validation fails, a 400 response with error details is returned, or 500 response if there are problems with database.
4. If validation passes, data is saved using Sequelize.
5. Backend returns a success response.

### Error handling

- Input validation errors return HTTP 400 with descriptive messages.
- Database or server errors return HTTP 500.
- Errors are logged on the server for debugging.

---

## d) Database

### Schema design

- A single `applications` table is used.
- Fields include personal details, links, domain selection, and text-based responses.
- `TEXT` type is used for long inputs like past experience.

### Why this structure

The assignment required storing form submissions only. A single-table design keeps the schema simple and easy to maintain while meeting all requirements.

### How data is stored and retrieved

- Sequelize ORM maps the model to the PostgreSQL table.
- Data is inserted using `Application.create()`

---

## e) Challenges

### What broke

- Frontend initially tried to send requests to `localhost` after deployment as I had fixed the environment variable on my laptop but forgot to push it to GitHub.
- Database connection failed due to incorrect credentials on the server.

### How I fixed it

- Switched to environment variables for API base URLs and pushed it to GitHub.
- Properly configured database environment variables on the server

### What I still don’t fully understand

- Some deployment platform internals
