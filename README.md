[README.md](https://github.com/user-attachments/files/36289661/README.md)
# RecipeFinder

A responsive recipe discovery app with a bold neo-brutalist interface, built with React and Tailwind CSS. Browse recipes, search by keyword, and open any dish for its ingredients and step-by-step instructions.

## Features

- **Browse recipes** in a responsive grid, six at a time, with **Load More** pagination
- **Search** recipes by keyword
- **Recipe details** including prep and cook time, servings, calories, rating, ingredients and instructions
- **Clear states** for loading, empty results, failed requests and unknown pages
- **Neo-brutalist design** with thick borders, hard shadows, flat colors and heavy type

## Tech Stack

| Purpose | Tool |
| --- | --- |
| UI library | React |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| HTTP client | Axios |
| Data source | [DummyJSON Recipes API](https://dummyjson.com/docs/recipes) |

## Getting Started

### Prerequisites

- Node.js 20.19 or newer
- npm

### Installation

From the project folder:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
├── public/                 # Static files
├── src/
│   ├── assets/             # Images and other assets
│   ├── components/
│   │   ├── Loader.jsx      # Loading indicator
│   │   ├── Navbar.jsx      # Top navigation
│   │   ├── NotFound.jsx    # 404 page
│   │   └── RecipeCard.jsx  # Recipe preview card
│   ├── hooks/
│   │   └── useLoading.jsx  # Custom hook
│   ├── pages/
│   │   ├── Home.jsx        # Recipe list and search
│   │   └── RecipeDetail.jsx
│   ├── App.jsx             # Routes
│   ├── index.css           # Theme and custom utilities
│   └── main.jsx            # Entry point
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/recipe/:id` | Recipe details |
| `*` | 404 Not Found |

## API Endpoints

| Endpoint | Used for |
| --- | --- |
| `GET /recipes?limit=6&skip={n}` | Listing recipes |
| `GET /recipes/search?q={query}&limit=6&skip={n}` | Searching |
| `GET /recipes/{id}` | Fetching one recipe |

Base URL: `https://dummyjson.com`. No API key is required.

## Customization

Colors and fonts are defined in the `@theme` block of `src/index.css`. The `brutal` (border and shadow) and `press` (hover and click movement) utilities are in the same file.

## Deployment

To deploy on Vercel, import the repository and use the Vite preset. Because the app uses client-side routing, `vercel.json` should rewrite all paths to `index.html`, so that refreshing a recipe page does not return a 404.
