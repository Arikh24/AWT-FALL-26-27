# Lab Task 2: AIUB Tech Fest Portal

A 3-page website for **AIUB Tech Fest 2026**, built with Next.js (App Router), TypeScript and Tailwind CSS.

**Name:** Arikh in Eden
**ID:** 23-52439-2
**Course:** Advanced Web Technologies

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/techfest` | Gradient hero banner, 3 stats boxes, 3 featured events |
| Events | `/techfest/events` | Category filter buttons and a responsive event grid |
| Register | `/techfest/register` | Form with validation and a success message |

## Components

- **EventCard**: card with badge, title, date, venue, seats bar and Book button
- **CategoryBadge**: Coding = purple, Workshop = teal, Showcase = orange
- **SeatsBar**: grey track with a coloured fill, red when full

## Features

- Fully responsive: phone (375px), tablet (768px), laptop (1280px)
- Filter events by category
- Sold-out events show a red bar and a disabled button
- Form validation with red errors and a green success card
- Styled with Tailwind CSS only (inline style used only for the seats bar width)

## How to Run

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000/techfest

## Folder Structure

```
Lab Task 2/
├── code/techfest/     (src/app/techfest folder)
├── screenshots/       (11 screenshots)
└── README.md
```
