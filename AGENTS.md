# AGENTS.md — Smart School Information System

## Project State

**Phase 1 — Frontend Mock Prototype only.** No backend, no auth, no database.
All data is mock/local JSON. Do not introduce real API calls, authentication, or server-side logic.

## Tech Stack

| Layer | Tool |
|-------|------|
| Build | Vite |
| UI | React 19 + TypeScript |
| Styling | Tailwind CSS + Shadcn UI |
| Routing | React Router |
| State | Zustand |
| Data fetching | TanStack Query (over mock service layer) |
| Charts | Recharts |
| Mock data | Local JSON in `src/mocks/` |

## Folder Conventions

```
src/
├── app/           App shell / providers
├── components/    Shared UI components
├── features/      Feature slices (dashboard, students, teachers, classes, curriculum, attendance, reports)
├── layouts/       Page layout wrappers
├── routes/        Route definitions
├── services/      Mock API service layer (replaces real HTTP calls)
├── store/         Zustand stores
├── mocks/         Local JSON mock data files
├── types/         Shared TypeScript types
└── utils/         Helpers
```

New features belong in `src/features/<domain>/`. Mock data goes in `src/mocks/`. Service functions in `src/services/` simulate API calls and return mock data.

## Key Constraints

- **No real backend.** `src/services/` must return mock data, not fetch from any server.
- **No authentication.** All roles (Super Admin, School Admin, Teacher, Homeroom Teacher, Student, Parent) are simulated without login guards.
- **Shadcn UI** is the component library — use its primitives rather than writing raw HTML/CSS.
- **TanStack Query** wraps mock service calls to enable realistic loading/error states.

## Modules

Dashboard · Student Management · Teacher Management · Class Management · Curriculum Management · Attendance Management (RFID-simulated) · Reporting (incl. Excel export stub).

## Future Phases (do not build yet)

- Phase 2: PHP Native REST API + MySQL backend
- Phase 3: ESP32 + RFID hardware integration (`POST /api/attendance/rfid`)
- Phase 4: Production deployment

When Phase 2 begins, `src/services/` becomes the only layer that needs swapping — keep that boundary clean.
