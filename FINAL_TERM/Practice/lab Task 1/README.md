# AWT Lab Task 1 – AIUB Course Registration System

A 4-page course registration system built with **Next.js (App Router)**, **React** and **TypeScript**, inside the given Next theme template. Styling uses a plain CSS file (no Tailwind).

A student can take a course only if:

1. they have not already taken it,
2. they passed its prerequisite,
3. the course has a free seat (max **40** students),
4. their total credits stay at **17** or less.

## Pages

| # | Page | URL | Type | What it shows |
|---|------|-----|------|---------------|
| 1 | Home | `/registration` | Server | Student name, ID, completed courses, the 4 rules, Start button |
| 2 | Offered courses | `/registration/courses` | Server | All 11 courses with code, name, credits, prerequisite, seats, FULL / seats left |
| 3 | Course detail | `/registration/courses/[code]` | Server | One course + Eligible / Not eligible; unknown code shows 404 |
| 4 | Register | `/registration/register` | Client | Take / Drop buttons, the 4 checks, message area, registered panel with total credits |

## Folder structure

```
src/app/registration/
├── data.ts                  student, initialCourses, MAX_CREDITS, MAX_SEATS
├── layout.tsx               nav bar with <Link> to all 4 pages
├── registration.css         plain CSS for all pages
├── page.tsx                 1. Home
├── courses/
│   ├── page.tsx             2. Offered courses
│   └── [code]/page.tsx      3. Course detail
├── register/
│   └── page.tsx             4. Register ("use client")
└── components/
    ├── CourseRow.tsx        one course row with a Take button
    └── RegisteredList.tsx   registered courses, Drop buttons, total credits
```

## How the rules are checked

When **Take** is clicked, `handleTake` in `register/page.tsx` checks the rules in this order and stops at the first failure:

| # | Rule | Check | Error message |
|---|------|-------|---------------|
| 1 | No duplicate | `registered.some(c => c.code === code)` | You have already taken `<course>`. |
| 2 | Prerequisite | `course.prereq.every(p => student.completed.includes(p))` | Cannot take `<course>`. Prerequisite not completed: `<prereq>`. |
| 3 | Seat limit | `course.enrolled >= MAX_SEATS` | `<course>` is FULL (40/40). |
| 4 | Credit limit | `totalCredits + course.credits > MAX_CREDITS` | Cannot take `<course>`. Credit limit is 17 (you have `<x>` cr). |

If all pass, the course is added, its `enrolled` goes up by 1, total credits update, and a green success message is shown. **Drop** removes the course, gives the seat back (`enrolled - 1`) and lowers total credits.

## React concepts used

- **Server vs Client Components:** only the Register page has `"use client"`.
- **useState:** `courses` (live seats), `registered`, `message`.
- **Components + props:** `CourseRow` and `RegisteredList` with TypeScript prop types.
- **Events:** `onClick` on Take and Drop.
- **List rendering:** `.map()` with the course code as `key`.
- **Conditional rendering:** FULL label, None for no prerequisite, green/red message, empty-list text.
- **Immutable updates:** `...spread`, `.map()`, `.filter()`; never `.push()` on state.
- **Dynamic route:** `[code]` with `await params` and `notFound()`.

## How to run

```bash
npm install
npm run dev
```

Then open [http://localhost:3000/registration](http://localhost:3000/registration).

> Note: `npm run build` fails because of the template's own `src/components/login-form.tsx` (it imports a file not included in the template). `npm run dev` works.

## Test cases

| Step | Action | Expected result |
|------|--------|-----------------|
| 1 | Open `/registration` | Home page with nav bar, student info and 4 rules |
| 2 | Click Courses | All 11 courses; CSC 1205 and CSC 4182 show FULL |
| 3 | Click CSC 2211 | Not eligible: missing CSC 2106 |
| 4 | Open `/registration/courses/XYZ-9999` | 404 page |
| 5 | Click Register | All courses with Take buttons; 0 / 17 |
| 6 | Take CSC 2106 | Success; 39/40; 3 / 17 |
| 7 | Take CSC 2106 again | Error: already taken |
| 8 | Take CSC 2211 | Error: prerequisite CSC 2106 not completed |
| 9 | Take CSC 1205 | Error: CSC 1205 is FULL (40/40) |
| 10 | Take CSC 2209 | Success; 40/40 FULL; 6 / 17 |
| 11 | Take MAT 2101, ENG 2101, PHY 1101, BAE 2101 | All succeed; 17 / 17 |
| 12 | Take CSC 2107 | Error: credit limit is 17 |
| 13 | Drop PHY 1101, then take CSC 2107 | PHY 1101 back to 12/40; CSC 2107 added; 15 / 17 |

All 13 steps pass.

## Screenshots

### 1. Home page
Student info, completed courses and the 4 rules.

![Home page](screenshots/01_home.png)

### 2. Offered courses
All 11 courses with seats; full courses show FULL.

![Offered courses](screenshots/02_courses.png)

### 3. Course detail
One course in full with its eligibility.

![Course detail](screenshots/03_detail.png)

### 4. Register: success
CSC 2106 registered successfully; seats 39 / 40; total credits 3 / 17.

![Register success](screenshots/04_register_success.png)

### 5. Register: prerequisite error
Cannot take CSC 2211 because CSC 2106 is not completed.

![Prerequisite error](screenshots/05_prereq_error.png)

### 6. Register: duplicate error
BAE 2101 is already taken.

![Duplicate error](screenshots/06_duplicate_error.png)

### 7. Drop a course
PHY 1101 dropped; its seat is returned and total credits go down.

![Drop course](screenshots/07_drop.png)
