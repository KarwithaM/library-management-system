# Individual Contributions

## Sheila Karwitha Mbae (Solo Developer)

As a solo developer, I handled all roles across the 6-week capstone:

### Week 1-2: Foundation & Auth

- Designed PostgreSQL schema with Prisma ORM (User, Book, Genre, Review models)
- Implemented JWT authentication with bcrypt password hashing
- Built role-based access control (RBAC) with custom `@Roles()` decorator and `RolesGuard`
- Created rate limiting on auth endpoints using `@nestjs/throttler`

### Week 3: React Frontend

- Built responsive catalog UI with Tailwind CSS
- Implemented debounced live search, genre filtering, and sorting
- Created reusable component architecture (BookCard, SearchBar, BookGrid)

### Week 4: Global State & Persistence

- Implemented ReadingListContext with useReducer (ADD/REMOVE/CLEAR actions)
- Built dual persistence: localStorage for guests + PostgreSQL sync for authenticated users
- Created merge-on-login logic to preserve guest reading lists

### Week 5: Transactional Core

- Built Borrow Request lifecycle with Prisma Enums (REQUESTED → RETURNED)
- Implemented snapshot pattern for historical data integrity
- Created server-side overdue fine calculator as pure function
- Built Space Booking system with temporal overlap conflict detection (409 Conflict)
- Added admin routes protected by RolesGuard

### Week 6: Capstone & Testing

- Advanced Feature: Book Reviews & Ratings with duplicate prevention (@@unique constraint)
- Wrote unit tests for fine calculator (2 passing tests)
- Wrote E2E tests for booking conflict detection and role checks
- Documented full API contract, schema decisions, and deployment process

### Tools & Technologies

NestJS, TypeScript, Prisma, PostgreSQL (Neon), React, Vite, Tailwind CSS, JWT, Jest, Supertest
