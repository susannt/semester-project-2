# Lotique – Auction House

Lotique is an online auction platform where users can explore listings, create their own auctions and place bids on items. The application was developed as part of the Noroff Front-end Development Semester Project 2.

**Live website:** https://susannt.github.io/semester-project-2/

**GitHub repository:** https://github.com/susannt/semester-project-2

## Technologies

The project was built using:

- HTML
- JavaScript (Vanilla JS)
- Tailwind CSS
- Vite
- Noroff API
- Git and GitHub
- GitHub Pages

## Features

### All users
- Browse active auction listings.
- Search and filter listings by category.
- View individual listing details, including images, descriptions and bid history.
- Register a new account.
- Log in to an existing account.

### Registered users
- View their profile and available credits.
- Edit profile, including avatar, banner and bio.
- Create new auction listings.
- Edit and delete their own listings.
- Place bids on other users' listings.

## Responsive Design

Lotique is designed to work across desktop and mobile screen sizes.

Tailwind CSS utility classes are used to create responsive layouts and consistent styling throughout the application. The navigation adapts to different screen sizes to provide a suitable experience on both desktop and mobile.

## Installation and Setup

To run the project locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone https://github.com/susannt/semester-project-2.git
   ```

2. Navigate to the project folder:

   ```bash
   cd semester-project-2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite.

## Build

To create a production build, run:

```bash
npm run build
```

The generated production files are placed in the `dist` directory.

## Tailwind CSS

The project uses Tailwind CSS v4, integrated with Vite through the `@tailwindcss/vite` plugin. Tailwind CSS is imported in `src/style.css` using:

```css
@import "tailwindcss";
```

Custom colors and font families are defined using the `@theme` directive in the same stylesheet. A separate tailwind.config.js file is not required for this setup.


## API

The application uses the Noroff Auction API v2 for authentication, user profiles, auction listings and bidding functionality.

API requests are handled through a shared API client.

## Deployment

The application is deployed using GitHub Pages.

GitHub Actions is configured to automatically build and deploy the project when changes are pushed to the `main` branch.

## AI Usage

AI tools were used as support and learning during development. A more detailed overview of AI usage is documented in `AI_LOG.md`.

## Author

Susann Oterø Thue
