# React Demo App

A React application built as part of a technical interview task. The application allows users to log in with a phone number, browse and search a list of users, and view detailed user information.

## Features

- Mock login with phone number validation
- Authentication state management using React Context API
- Session persistence using localStorage
- Protected routes and logout functionality
- User data fetched from the JSONPlaceholder REST API
- Dynamic search by user name
- Individual user detail pages
- Loading and error handling
- Responsive layout using custom CSS

## Technologies

- React
- JavaScript
- Vite
- React Router
- React Context API
- CSS
- Jest
- React Testing Library
- JSONPlaceholder API

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Demo Login

Use the following phone number to log in:

```text
+254712345678
```

The application uses mock authentication and does not require a real user account or backend authentication service.

## Testing

Run the automated tests:

```bash
npm test
```

The project includes nine tests covering phone number validation, login form rendering, error handling, and successful login.

## Code Quality

Run ESLint:

```bash
npm run lint
```

## Production Build

Generate a production build:

```bash
npm run build
```

The generated files are available in the `dist` directory.

## Project Structure

```text
src/
├── components/
├── context/
├── pages/
├── services/
├── tests/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## External API

The application uses JSONPlaceholder to retrieve demonstration user data.

https://jsonplaceholder.typicode.com/users

An internet connection is required to retrieve user information.