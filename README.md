# Movie App

A small mobile app for discovering movies: browse what's trending, coming soon,
top rated and popular, then open a movie to read its details.

## Features

- **Home** — auto-playing carousel of trending movies, followed by horizontal
  rails for upcoming, top rated and popular titles.
- **Movie details** — full-width backdrop, title, status, release year, runtime,
  genres and overview. Includes a back button and a favorite toggle.
- **Loading states** — each screen shows a loader while data is being fetched.

## Screens

| Screen | Description |
| --- | --- |
| Home | Trending carousel plus the three movie rails |
| Movie detail | Details for a single movie, opened from any card |

## Project layout

```
app/                 routes (home + movie detail)
components/layout/   home page sections and top menu
components/screens/  full screen views
components/ui/       shared pieces (movie card, loader)
api/                 data fetching and image URL helpers
const/               API credentials
types/               movie data shapes
```

## Notes

- Movie data comes from an external catalog service; its key lives in `const/`.
- The favorite button is visual only — nothing is persisted yet.
- The search icon in the top menu is a placeholder.
