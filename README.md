# SuShef Frontend

SuShef is a React frontend for an inventory management application. It currently provides the login and account registration screens, including form validation feedback and API integration with a Spring Boot backend.

## Features

- Email and password login
- Account registration with password confirmation
- Loading and backend error states
- JWT token storage in `localStorage`
- Responsive, image-backed authentication pages
- Page metadata with React Helmet
- Login and signup route aliases

## Tech Stack

- React 19
- TypeScript
- Vite 8
- React Router
- Axios
- Lucide React
- React Helmet Async

## Routes

| Route | Page |
| --- | --- |
| `/` | Redirects to `/user/login` |
| `/user/login` | Login |
| `/login` | Login alias |
| `/user/signup` | Registration |
| `/signup` | Registration alias |
| `/inventory` | Post-authentication destination; route implementation is pending |

Successful login and registration store the returned JWT token as `token` in `localStorage`, then navigate to `/inventory`.

> **Security note:** JWT storage is currently implemented with `localStorage`. The project plans to evaluate safer alternatives, such as `HttpOnly` cookies where supported by the backend architecture, because this can reduce access to authentication tokens from client-side JavaScript.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A running SuShef backend API

### Installation

```bash
npm install
```

### Backend Configuration

The API base URL defaults to `http://localhost:8080`.

To use another backend, create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8080
```

The frontend sends requests to:

- `POST /user/login`
- `POST /user/register`

Both endpoints should return an authentication response containing a `token` field.

### Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Type-check and create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Project Structure

```text
src/
  auth/
    api/
      logic/
        useLogin.ts
        useRegister.ts
      authService.ts
    components/
      AuthCard.tsx
      IconInput.tsx
    pages/
      LoginForm.tsx
      loginPage.tsx
      signupPage.tsx
    types/
      index.ts
  assets/
  App.tsx
  main.tsx
  index.css
```
