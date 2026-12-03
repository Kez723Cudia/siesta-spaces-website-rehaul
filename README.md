# Siesta Spaces Website Rehaul

A student rehaul of the Siesta Spaces hostel website (Manila and Boracay), built for a Data Structures and Algorithms quiz.

- Current website: https://www.siestaspaces.com/
- Repository: https://github.com/Kez723Cudia/siesta-spaces-website-rehaul

> All people, contact details, prices, availability, and reviews in this project are **dummy data**. This is a front-end showcase only: there is no login, no database, and no form sends anything.

## Background

Siesta Spaces is a hostel business with two branches: San Miguel in Manila and Station 2 in Boracay. Its current website is built on Wix and loads a new page on every link, so it is not a single-page application. It has seven pages: the home page (with About Us and Locations sections), Book a Room, Boracay, Manila, Privacy Policy, Refund Policy, and Terms and Conditions.

## Why the current website needs improvement

**Navigation and layout**
- The see-through menu overlaps page text, and a hamburger menu appears even on desktop.
- Page addresses are unclear (for example `/copy-of-boracay` for Manila).
- The booking page is slow and shows a spinner while it loads.

**Content**
- Room details hide behind "Read more" popups that have no "See less".
- There is no team or "who we are" section.
- Phone numbers and emails are inconsistent between pages.

**Policy pages**
- The policies are long bullet lists with no structure.
- The Privacy Policy still contains the placeholder "[Insert Contact Email]".
- The Refund page is titled "Privacy Policy".
- The refund timeline conflicts: 30 to 35 business days on one page and 14 in the terms.

## What this rehaul does

- Works as a single-page application. No link reloads the page.
- Home combines the hero, about, highlights, rooms, amenities, locations, team, testimonials, and a call to action, so a visitor learns who the hostel is without leaving the page.
- Each branch has its own page with a gallery, directions, its rooms, a map link, and a sample contact form (merged here from the original contact details).
- Each room has a detail page with a rate card.
- The policy pages have a short introduction, numbered sections, and an "On this page" menu.
- The Book a Room page guides the visitor through three steps (dates, rooms, review), keeps the room they chose on the detail page, and shows a running total.
- The layout is mobile responsive.

## Routes

| Route | Page |
|---|---|
| `/` | Home: hero, highlights, about, rooms, amenities, locations, team, testimonials, call to action |
| `/book-a-room` | Choose dates and rooms, see rates and a reservation summary. `?room=ID` opens it with a room already added |
| `/rooms/:roomId` | Room detail with photo, description, rate card, and amenities |
| `/locations/boracay` | Boracay branch page |
| `/locations/manila` | Manila branch page |
| `/privacy-policy` | Privacy Policy |
| `/refund-policy` | Refund Policy |
| `/terms-and-conditions` | Terms and Conditions |
| `*` | 404 page for unknown addresses |

## Tech stack

- React (latest) with Vite, JavaScript only
- React Router for routing
- Bootstrap 5 with the Flatly Bootswatch theme, using Bootstrap classes only (no Bootstrap components)
- React Bootstrap is installed as the course requires, but no React Bootstrap components are used
- A small amount of custom CSS in `src/index.css` for the warm theme
- No component libraries; all components are written for this project

## Getting started (Windows and Mac)

You need Git and Node.js (current LTS version). To check whether they are already installed, run `git --version` and `node -v`.

1. Open **PowerShell** (Windows) or **Terminal** (Mac).
2. Clone the repository:

```
git clone https://github.com/Kez723Cudia/siesta-spaces-website-rehaul.git
```

3. Go into the folder:

```
cd siesta-spaces-website-rehaul
```

4. Install the dependencies:

```
npm install
```

5. Start the development server:

```
npm run dev
```

6. Open the address it prints, usually http://localhost:5173.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Creates a production build in `dist` |
| `npm run preview` | Previews the production build |

## Project structure

```
src/
  components/   Reusable components (Navbar, Footer, Room, Gallery, ...)
  data/         Dummy data files (rooms, locations, team, policies, ...)
  screens/      One component per route
  utilities/    Helper functions (price and date formatting)
```

## Dummy data

All names, prices, contact details, availability notes, and testimonials are invented for this project. The team members are not real people. The addresses and phone numbers are not the business's real details.

## Photo credits

Photos (extracted from Pinterest) used for this school project.

| File | Photographer | Source |
|---|---|---|
| `hero-bedroom.jpg` | | |
| `room-standard-manila.jpg` | | |
| `room-family-manila.jpg` | | |
| `room-standard-boracay.jpg` | | |
| `room-family-boracay.jpg` | | |
| `location-boracay.jpg` | | |
| `location-manila.jpg` | | |

## Git workflow

Each screen was built on its own branch with one commit per component, then merged into `main` through a pull request.