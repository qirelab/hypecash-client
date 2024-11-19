## Important Project Dependencies

- node.js: ^22.3.0
- npm: ^10.8.1

## Getting Started

First, all dependencies must be installed:
```bash
npm install   # Installs all the necessary dependencies specified in package.json
```
Next, we need to start the server:
```bash
npm run dev       # Starts the development server with Turbopack for faster and optimized hot reloading
# or
npm run build     # Builds the project for production environment, minifies and optimizes the files
# or
npm run start     # Starts the application in production mode after running npm run build
```
If necessary, check the code:
```bash
npm run lint      # Runs the linter (eslint) to check the code for style issues and prevent errors
```
Open http://localhost:3000 in your browser to see the result.

## Project Structure
hypecash-client/
│
├── public/                # Static files
│   ├── images/            # Images
│   └── assets/            # Other static resources (fonts, icons, etc.)
│
├── src/                   # Main source code of the application
│   ├── app/               # Routes and page logic (since we use the App router)
│   │   └── (modules)      # Modules or contexts for organizing nested pages
│   │       └── page.tsx   # Main page of the module
│   │
│   ├── components/        # Reusable components
│   │
│   ├── features/          # Features/functional blocks organized by business logic
│   │   ├── auth/          # Authentication functionality
│   │   └── profile/       # Profile handling
│   │
│   ├── hooks/             # Custom hooks
│   │
│   ├── tests/             # Tests written using Jest/Cypress
│   │
│   ├── services/          # Working with external services, e.g., Firebase API
│   │   └── firebaseService.ts # Working with user API (example)
│   │
│   ├── store/             # State management (e.g., Redux or Context API)
│   │   └── authSlice.ts   # Slice or context for authentication (example)
│   │
│   ├── styles/            # Global styles and themes
│   │   ├── Base/          # Core application styles (global styles, reset, and variables)
│   │   │   ├── globals.scss   # Global styles for the application
│   │   │   └── variables.scss # SCSS variables
│   │   │
│   │   ├── Components/    # Styles for reusable components
│   │   │   └── button.scss  # Example styles for the button component
│   │   │
│   │   └── State/         # Styles for application states (e.g., errors, loading, etc.)
│   │       └── state.scss   # Example styles for states
│   │
│   └── types/             # Global types and TypeScript interfaces
│       └── user.ts        # Example user interface
│
└── .env                   # Environment variables


## Heroku

The following links are available for deployment on Heroku:

- **Staging Frontend**: (https://staging-hypecash-2b697877af0c.herokuapp.com/en) # Development stage for the frontend, where new changes can be tested before publishing to production.

- **Staging Backend**: (https://staging-hypecash-api-943e023905f1.herokuapp.com) # Development stage for the backend, where tests and checks of the API functionality are conducted.

- **Production Frontend**: (https://hypecash-252ed940b804.herokuapp.com/en) # The final version of the frontend available to users.

- **Production Backend**: (https://hypecash-api-252359ea22ce.herokuapp.com) # The final version of the backend serving requests in production mode.
