# UJAAS Project Report

## 1. Project Overview

UJAAS is a full-stack coaching institute platform built for three primary roles:

- `student`
- `faculty`
- `admin`

The project combines a public-facing institute website with an authenticated academic management system. It supports student onboarding, institute content management, batch and subject administration, test and DPP workflows, notes/file distribution, faculty review, notifications, and analytics-oriented reporting.

At a high level:

- `frontend/` contains the React + TypeScript single-page application
- `backend/` contains the Node.js + Express API and PostgreSQL integration
- `testsprite_tests/` contains automated test assets and scenario files
- `build/` stores frontend production build output

## 2. Core Functionalities

### Public / Landing Experience

- Public landing page for the institute
- Course display
- Faculty showcase
- Achievers section
- Vision/leadership section
- Contact information
- "Get Started" flow
- Prospect/enquiry form submission
- Query tracking and status management

### Authentication and User Management

- Login for admin, faculty, and student users
- Session refresh flow
- JWT-based authentication
- Access token + refresh token handling
- Role-aware routing and dashboard rendering
- Logout flow
- Admin password reset for users
- User password change flow
- Profile management
- Avatar upload and deletion

### Student Features

- Student dashboard
- Profile and personal details
- Assigned batch view
- Test series listing
- Test attempt start/resume/submit flow
- Auto-save test progress
- Attempt history and result summaries
- Performance analytics and rankings
- DPP practice and DPP performance insights
- Question bank access
- Sticky/admin notifications
- Faculty review participation

### Faculty Features

- Faculty dashboard
- Batch-linked visibility
- Student-related views
- Notes/content workflows
- Test preview access
- Published test visibility
- Student rating visibility
- Faculty profile

### Admin Features

- Admin dashboard
- Student creation, editing, deletion, and batch assignment
- Faculty creation, editing, deletion, and assignment
- Batch creation, update, activation, deletion, and permanent deletion
- Subject and chapter management
- Landing page content management
- Prospect query management
- Test creation
- Draft test save/resume
- Test publishing and force-live controls
- DPP creation
- Notes upload/management
- Notice/notification management
- Question bank upload and management
- Student analytics, rankings, and ratings views
- Timetable upload and deletion

### Assessment and Academic Workflows

- Multi-batch test targeting
- Scheduled tests with automatic status changes
- Draft/upcoming/live/completed test lifecycle support in schema and logic
- Question-level metadata:
  - subject
  - section
  - type
  - options
  - explanation
  - difficulty
  - negative marking
- Attempt scoring and ranking
- First-attempt ranking logic
- Per-student and per-test analytics
- DPP creation, targeting, attempts, and scoring

### Notifications and Review Flows

- Multi-batch notifications
- Sticky notifications
- Student read/delete delivery tracking
- Faculty review sessions with expiry windows
- Review notifications pushed to students
- Review submission and faculty rating recalculation

### File and Media Handling

- Avatar uploads with image optimization
- Landing page image uploads
- Question image uploads
- Notes/document uploads
- Question bank file uploads
- Batch timetable uploads
- Storage deletion and cleanup handling

## 3. Frontend Stack

### Main Libraries

- `react` for UI rendering
- `react-dom` for browser mounting
- `typescript` for typed frontend development
- `vite` for development/build tooling
- `@vitejs/plugin-react-swc` for fast React compilation via SWC
- `tailwindcss` for utility-first styling
- `clsx` for conditional class composition
- `tailwind-merge` for safe Tailwind class merging
- `motion` for animation and transitions
- `lucide-react` for iconography
- `react-easy-crop` for avatar/image cropping UX
- `sonner` for toast notifications

### Frontend Structure

- `src/App.tsx` is the main application shell and role-routing coordinator
- `src/components/` holds public pages, dashboards, admin/faculty/student feature UIs, and shared UI blocks
- `src/api/` contains API client modules for each domain
- `src/hooks/` contains reusable view/state hooks
- `src/utils/` contains formatting, device, profile, and test helpers
- `src/styles/` contains global/layer CSS
- `src/theme.tsx` provides theme state management

### Frontend Implementation Approaches

- SPA architecture with React state-driven routing behavior
- Lazy loading with `React.lazy` and `Suspense`
- Role-based dashboard composition
- Local client-side caching for tests, analysis data, and landing content
- API retry-after-refresh pattern on `401`
- `localStorage` usage for:
  - JWT access token
  - theme preference
  - landing-page fallback persistence
- Device-aware requests for test attempts using `X-Device-Id`
- Mobile blocking for admin/faculty dashboard usage
- Proxy-based local development using Vite `/api` forwarding

## 4. Backend Stack

### Main Libraries

- `express` for REST API handling
- `cors` for cross-origin support
- `helmet` for security headers
- `dotenv` for environment variable loading
- `pg` for PostgreSQL connectivity
- `multer` for multipart/form-data upload handling
- `sharp` for image resize/compression
- `@aws-sdk/client-s3` for S3-compatible storage operations
- `redis` and `@upstash/redis` for cache access
- Node.js built-ins such as `crypto`, `fs`, and `path`

### Backend Structure

- `src/app.js` wires middleware and routes
- `src/index.js` starts the HTTP server and the background scheduler
- `src/routes/` groups API endpoints by domain
- `src/controllers/` handles request/response orchestration
- `src/services/` contains core business logic
- `src/db/` manages database connectivity
- `src/middleware/` contains auth, cookies, and Redis caching middleware
- `src/utils/` contains JWT, password, device, cache, and Redis helpers
- `scripts/` contains migration, seed, audit, and utility scripts

### Exposed API Areas

- `/api/auth`
- `/api/profile`
- `/api/landing`
- `/api/queries`
- `/api/batches`
- `/api/faculties`
- `/api/students`
- `/api/tests`
- `/api/dpps`
- `/api/chapters`
- `/api/notes`
- `/api/question-bank`
- `/api/upload`
- `/api/subjects`
- `/api/faculty-reviews`
- `/api/notification-center`

## 5. Database and Data Model

The backend uses PostgreSQL with a SQL schema and migration tracking table.

### Main Domain Tables

- `users`
- `students`
- `faculties`
- `batches`
- `subjects`
- `batch_subjects`
- `chapters`
- `notes`
- `tests`
- `questions`
- `test_target_batches`
- `test_attempts`
- `dpps`
- `dpp_target_batches`
- `dpp_attempts`
- `dpp_sessions`
- `student_ratings`
- `faculty_review_sessions`
- `faculty_reviews`
- `notifications`
- `notification_batches`
- `notification_deliveries`
- `prospect_queries`
- `landing_courses`
- `landing_faculty`
- `landing_achievers`
- `landing_visions`
- `landing_page_data`
- `question_bank_files`
- `question_bank_batch_links`
- `refresh_tokens`
- `token_blacklist`

### Data Modeling Characteristics

- UUID-based identifiers
- Enum usage for:
  - user roles
  - query status
  - test format
  - test status
  - notification type
- Foreign-key driven relational design
- Unique constraints for batch-subject, rating, attempt, and review integrity
- Indexed attempt, token, and notification access paths
- JSONB usage for answers, metadata, options, and page content

## 6. Storage, Infra, and Runtime Services

### Object Storage

The project uses S3-compatible object storage for:

- avatars
- landing page images
- question images
- notes files
- question bank files
- timetables

Storage path design is structured and context-based, for example:

- `avatars/...`
- `questions/tests/...`
- `questions/dpps/...`
- `landing-page/...`
- `notes/...`
- `question-bank/...`
- `timetables/...`

### Image/File Handling Approach

- `multer` receives uploaded files
- `sharp` optimizes avatar images to WebP
- filenames and path segments are sanitized before upload
- object URLs are stored in the database
- delete failures are queued for retry instead of blocking business operations

### Cleanup Queue

The backend includes a file-backed cleanup queue:

- queue file defaults to `backend/runtime/storage-cleanup-queue.json`
- failed storage deletions are enqueued
- retry scripts are available to process the backlog later

### Redis / Upstash Caching

Caching is optional and enabled when Upstash environment variables are configured.

Used approaches include:

- read-through cache middleware
- response interception for cache writes
- wildcard and exact-key invalidation
- SCAN-based pattern flushing
- cache invalidation after mutations

## 7. Technical Approaches Used

### Authentication and Session Strategy

- JWT access tokens
- refresh-token rotation support via `refresh_tokens`
- token blacklist support
- cookies used alongside bearer access token handling
- frontend retries failed protected calls after refresh
- long-lived TTL defaults are configured, but remain environment-tunable

### Role-Based Access Model

- student/faculty/admin roles are central to both frontend UI and backend API access
- route and dashboard behavior changes by role
- batch-linked filtering controls what students and faculty can access

### Assessment Engine Approach

- tests and DPPs are modeled separately but share similar assessment concepts
- attempts persist answers and timing state
- scoring is computed on submission
- ranking logic is based on submitted attempts
- active-attempt uniqueness is enforced at the database level
- draft test editing uses diff-based question updates rather than full recreation

### Scheduling Approach

- backend scheduler runs every 30 seconds
- upcoming tests are promoted to live based on `Asia/Kolkata` scheduling logic
- when a test goes live:
  - cache is invalidated
  - student notifications are generated
- expired review notifications are also cleaned during the scheduler cycle

### Storage-Safe Mutation Approach

- DB deletes are not tightly blocked by storage-delete failures
- image URLs are diffed during updates
- removed files are cleaned up after commit
- context-wide bulk cleanup is attempted when tests/DPPs are deleted

### Compatibility and Evolution Approach

The codebase shows evidence of schema evolution and backward compatibility handling, including:

- support for both `duration_mins` and `duration_minutes`
- support for both `correct_ans` and `correct_answer`
- migration scripts for schema hardening and data changes
- student batch access model abstraction via service helpers

## 8. Tooling and Scripts

### Frontend Scripts

- `npm run dev`
- `npm run build`

### Backend Scripts

- `npm run dev`
- `npm run start`
- `npm run db:test`
- `npm run db:migrate`
- `npm run db:migrate:delete-cascade-hardening`
- `npm run db:migrate:student-ratings-decimal`
- `npm run db:audit:storage-refs`
- `npm run storage:cleanup:retry`
- `npm run storage:cleanup:retry:50`
- `npm run db:reset`
- `npm run db:status`
- `npm run db:seed`
- `npm run test:cache-consistency`
- `npm run cleanup:cache-test-subjects`
- `npm run test:batch-student-lifecycle`
- `npm run test:new-test-student-visibility`
- `npm run test:storage-bucket-structure`
- `npm run test:avatar-db-persistence`
- `npm run test:avatar-storage-object`
- `npm run test:faculty-rating-visibility`

### Additional Utility Scripts Present

- schema inspection/check scripts
- migration helpers
- cache utilities
- notification inspection
- environment loading helpers
- frontend seed data generation scripts

## 9. Testing and Quality Assets

The repository includes test-oriented assets in multiple forms.

### Present in the Repo

- backend smoke/verification scripts
- API scenario scripts
- frontend/user-flow scenario scripts
- generated test plans under `testsprite_tests/`

### Covered Scenario Areas

- backend health
- login success/failure
- student dashboard rendering
- batch creation
- student creation and validation
- admin remarks
- faculty review notification flow
- test-series wizard flow
- autosave behavior
- storage cleanup and replacement verification

## 10. Deployment and Environment Notes

### Frontend

- built with Vite
- output directory is `frontend/build`
- includes `vercel.json`, indicating Vercel-oriented deployment support
- supports direct API base URL or dev proxy configuration

### Backend

- runs by default on port `4000`
- expects PostgreSQL
- optionally expects S3-compatible storage
- optionally expects Upstash Redis
- supports configurable CORS and frontend origin values

## 11. Summary

This project is not just a marketing website; it is a role-based coaching management system with academic operations built in. Its strongest implementation areas are:

- multi-role platform design
- strong backend domain modeling
- assessment/test lifecycle support
- file and media storage integration
- operational scripts for migrations, seeding, audits, and cleanup
- practical resilience patterns such as cache invalidation, queued storage cleanup, and refresh-based auth recovery

Overall, the stack and structure indicate a custom-built education operations platform designed for real institute workflows rather than a simple content site.
