# LightDB

LightDB is a small, TypeScript-based lightweight filesystem-backed database used for learning and tests. It provides simple disk and memory utilities to manage tables, columns and rows for experimentation and unit testing.

**Prerequisites**
- **Node.js**: v18+ recommended
- **npm**: shipped with Node.js (or use `pnpm`/`yarn` if you prefer)

**Install**
Install dependencies with:

```powershell
npm install
```

**Run tests**
This project uses `vitest` for tests. Run the test suite with:

```powershell
npm run test
```

Run tests in watch mode while developing:

```powershell
npx vitest --watch
```

**Build / TypeScript**
The project contains TypeScript source files. To compile the project to JavaScript (using the local `typescript` dev dependency):
    `npm run compile`


**Project layout (short)**
- `lightDatabase.ts` — main library entry points and public API
- `internal/` — implementation modules (disk, memory, structures)
- `tests/` — unit tests and test data (`tests/data/`)

**Notes & Contributing**
- Follow the existing TypeScript style and run the tests before opening PRs.
- License is defined in `package.json` (ISC).
