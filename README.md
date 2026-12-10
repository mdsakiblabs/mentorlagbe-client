# MentorLagbe --- Tutor & Tuition Management Platform

```{=html}
<p align="center">
```

`<strong>`{=html}A full-stack platform connecting students with tutors
and teaching opportunities.`</strong>`{=html}

```{=html}
</p>
```

```{=html}
<p align="center">
```

`<a href="https://mentorlagbe-client-orpin.vercel.app">`{=html}Live
Application`</a>`{=html} ·
`<a href="https://github.com/mdsakiblabs/mentorlagbe-client">`{=html}Frontend
Repository`</a>`{=html} ·
`<a href="https://github.com/mdsakiblabs/mentorlagbe-server">`{=html}Backend
Repository`</a>`{=html}

```{=html}
</p>
```

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Project Repositories](#project-repositories)
- [Core Features](#core-features)
- [User Roles & Workflows](#user-roles--workflows)
- [How the Platform Works](#how-the-platform-works)
- [Technology Stack](#technology-stack)
- [Application Pages](#application-pages)
- [Backend API Overview](#backend-api-overview)
- [Project Architecture](#project-architecture)
- [Environment Variables](#environment-variables)
- [Local Installation & Setup](#local-installation--setup)
- [Authentication & Authorization](#authentication--authorization)
- [Tuition & Application Lifecycle](#tuition--application-lifecycle)
- [Image Upload](#image-upload)
- [Pro Plan & Payments](#pro-plan--payments)
- [Deployment](#deployment)
- [Security Notes](#security-notes)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

**MentorLagbe** is a full-stack web application designed to make private
tutoring opportunities easier to discover and manage. It connects
students who are looking for academic support with tutors who want to
find teaching opportunities.

The platform provides separate experiences for **Students**, **Tutors**,
and **Administrators**. Students can explore tuition posts and apply to
suitable opportunities. Tutors can publish tuition posts, manage their
listings, and review student applications. Administrators can oversee
platform activity and manage important approval workflows.

MentorLagbe also includes social authentication, role-based access
control, image uploads, and a Pro upgrade/payment workflow.

The frontend and backend are maintained in separate repositories and
communicate through REST APIs.

## Live Demo

Service URL

---

Frontend https://mentorlagbe-client-orpin.vercel.app
Backend API https://mentorlagbe-server-mo0q.onrender.com
Backend health check https://mentorlagbe-server-mo0q.onrender.com/

> The backend may take a short time to respond if the hosting service
> has put the instance to sleep.

## Project Repositories

---

Part Repository

---

Frontend [mentorlagbe-client](https://github.com/mdsakiblabs/mentorlagbe-client)

Backend [mentorlagbe-server](https://github.com/mdsakiblabs/mentorlagbe-server)

---

## Core Features

### Authentication & User Accounts

- Email and password authentication.
- Google sign-in and registration.
- GitHub sign-in and registration.
- User roles: `student`, `tutor`, and `admin`.
- Protected routes and role-based access control.
- User profile management.

### Student Features

- Browse available tuition opportunities.
- View tuition details.
- Apply for suitable tuition posts.
- Prevent duplicate applications to the same tuition.
- Track submitted applications from the student area.
- Manage account profile information.

### Tutor Features

- Create and publish tuition posts.
- Upload a tuition banner image.
- View and manage their own tuition posts.
- Update or remove tuition posts.
- Track tuition approval status.
- View student applications for their tuition posts.
- Accept suitable applicants.

### Admin Features

- Dedicated admin dashboard.
- Review pending tuition posts.
- Approve or reject tuition posts.
- View and manage platform users.
- Review payment records and platform statistics.
- Access administrative management sections.

### Platform & UI

- Responsive layouts for mobile, tablet, and desktop.
- Separate dashboards for each user role.
- Profile management.
- Toast notifications and user feedback.
- About Us, Contact, and Help Center pages.
- Searchable, category-based FAQ accordion in the Help Center.

### Pro Plan

- Pro upgrade flow for eligible student and tutor accounts.
- Stripe Checkout session integration.
- Payment webhook endpoint.
- Payment session duplicate protection.
- Pro plan status update after the payment flow.

---

## User Roles & Workflows

### 1. Student

1.  Register or sign in as a student.
2.  Browse available tuition posts.
3.  Open a tuition details page.
4.  Submit an application to a suitable tuition.
5.  Follow application status from the student dashboard.
6.  Manage personal profile information.

### 2. Tutor

1.  Register or sign in as a tutor.
2.  Create a tuition post with the required details.
3.  Upload a banner image if needed.
4.  Submit the post for review.
5.  Wait for admin approval where applicable.
6.  Manage tuition posts and review applicants.
7.  Accept a suitable student application.

### 3. Admin

1.  Sign in with an admin account.
2.  Open the admin dashboard.
3.  Review platform statistics and activity.
4.  Review pending tuition posts.
5.  Approve or reject submissions.
6.  Review users and payment records.

---

## How the Platform Works

MentorLagbe uses a client-server architecture.

1.  A user interacts with the Next.js frontend.
2.  The frontend sends HTTP requests to the Express backend.
3.  The backend validates the request and verifies the user's
    authentication token when the route is protected.
4.  Role-protected operations check whether the authenticated user has
    the required role.
5.  The backend reads or writes application data in MongoDB.
6.  The API returns a JSON response to the frontend.
7.  The frontend updates the interface and displays the relevant result.

Authentication is handled by Better Auth. The backend verifies access
tokens using the configured JWT/JWKS setup before allowing protected
operations.

---

## Technology Stack

### Frontend

---

Technology Purpose

---

Next.js 16 (App Router) React framework, routing, and
application rendering

React 19 Component-based user interface

JavaScript Application logic

Tailwind CSS 4 Utility-first styling

Better Auth Client-side authentication
integration

Lucide React Interface icons

React Icons Social and other icons

Recharts Charts and dashboard visualizations

React Hot Toast Toast notifications

Sonner Notification UI

clsx Conditional class names

tailwind-merge Merging Tailwind CSS classes

---

### Backend

Technology Purpose

---

Node.js JavaScript runtime
Express 5 REST API server
MongoDB Database
MongoDB Node.js Driver Database operations
Better Auth Authentication
Better Auth Mongo Adapter Better Auth persistence in MongoDB
JOSE JWT/JWKS-related token verification
Multer Multipart file upload handling
ImgBB Image hosting for uploaded images
Stripe Checkout and payment integration
CORS Cross-origin request handling
dotenv Environment variable configuration
file-type File type inspection

### Deployment & Services

- **Vercel** --- frontend deployment.
- **Render** --- backend deployment.
- **MongoDB Atlas** --- hosted database.
- **ImgBB** --- image hosting.
- **Stripe** --- payment integration.
- **Google OAuth** --- social authentication provider.
- **GitHub OAuth** --- social authentication provider.

---

## Application Pages

The application includes public pages and role-specific dashboard areas.

---

Area Purpose

---

Home Introduces the platform and
provides access to tuition
opportunities

Tuition listing Displays available tuition posts

Tuition details Shows an individual tuition post
and its relevant actions

Sign in / Sign up User authentication and
registration

Student dashboard Student overview and
application-related activities

My Applications Displays the student's submitted
applications

Tutor dashboard Tutor overview and tuition
management

Post Tuition Allows tutors to create tuition
posts

My Tuitions Allows tutors to manage their own
posts

Applicants Displays applications received by a
tutor

Admin dashboard Administrative overview

Admin users User management

Admin tuitions Tuition review and approval

Admin transactions Payment record overview

Profile Shared user profile management

Payment success / cancel Payment result pages

About Us Information about MentorLagbe

Contact Contact information and contact
form interface

Help Center Searchable FAQs for general users,
students, and tutors

---

> Dashboard access and available actions depend on the authenticated
> user's role.

---

## Backend API Overview

The backend exposes REST API route groups under the `/api` prefix.

---

Route group Responsibility

---

`/api/auth/*` Authentication, sessions, and
social login callbacks

`/api/tuitions` Tuition creation, listing, details,
updates, deletion, and
status-related operations

`/api/applications` Student applications and
application management

`/api/admin` Administrative operations,
approvals, users, statistics, and
payment overview

`/api/payments` Checkout session and
payment-related operations

`/api/payments/webhook` Stripe webhook handling

`/api/profile` User profile operations

`/api/upload-image` Image upload operations

---

The backend root endpoint (`/`) returns a simple API health response:

```text
MentorLagbe API is running!
```

> The route groups above describe the API structure. Refer to the
> backend source code for the exact HTTP methods, request bodies, query
> parameters, and authorization requirements of individual endpoints.

---

## Project Architecture

MentorLagbe is split into two independent applications:

```text
MentorLagbe/
│
├── mentorlagbe-client/       # Next.js frontend
│   ├── public/
│   ├── src/
│   │   ├── app/              # App Router pages and layouts
│   │   ├── components/       # Reusable UI components
│   │   └── ...
│   ├── package.json
│   └── .env
│
└── mentorlagbe-server/       # Express backend
    ├── src/
    │   ├── config/           # Database and auth configuration
    │   ├── middleware/       # Authentication and authorization
    │   ├── routes/           # API route handlers
    │   ├── controllers/      # Request handling and business logic
    │   └── server.js         # Backend entry point
    ├── .env
    ├── .env.example
    └── package.json
```

> This is a high-level architectural overview. Individual filenames and
> folders may differ as the codebase evolves.

---

## Environment Variables

Create a `.env` file in the relevant project directory. Never commit
real credentials or secret keys.

### Backend `.env`

The backend repository includes an `.env.example` file. Use it as the
starting point:

```env
PORT=5000
DB_NAME=mentorlagbe
MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_URL=http://localhost:5000
BETTER_AUTH_SECRET=your_better_auth_secret

CLIENT_URL=http://localhost:3000

IMGBB_API_KEY=your_imgbb_api_key

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

Use the deployed frontend/backend URLs in the production environment
instead of the localhost URLs. Configure the OAuth callback URLs in the
Google and GitHub developer consoles to match the deployed Better Auth
callback endpoints.

### Frontend `.env`

Configure the frontend API and Better Auth URLs:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
```

Use the deployed backend URL for production environment variables.

> Environment variable names must match the names referenced by the
> application code. If the implementation changes, update this section
> accordingly.

---

## Local Installation & Setup

### Prerequisites

Install the following before running the project:

- Node.js (Node.js 24 was used during backend development).
- npm.
- A MongoDB database (local MongoDB or MongoDB Atlas).
- Google OAuth credentials (if Google login is required).
- GitHub OAuth credentials (if GitHub login is required).
- ImgBB API key (for image uploads).
- Stripe credentials (for payment functionality).

### 1. Clone the Frontend

```bash
git clone https://github.com/mdsakiblabs/mentorlagbe-client.git
cd mentorlagbe-client
npm install
```

Create the frontend `.env` file and configure the required variables.

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

### 2. Clone the Backend

Open another terminal:

```bash
git clone https://github.com/mdsakiblabs/mentorlagbe-server.git
cd mentorlagbe-server
npm install
```

Create the backend `.env` file. Add your MongoDB connection string,
Better Auth secret, OAuth credentials, ImgBB key, and Stripe
configuration.

Start the backend in development mode:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

For production-style startup:

```bash
npm start
```

### 3. Connect Frontend & Backend

Make sure the frontend API URL points to the backend server:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
```

Also ensure the backend's `CLIENT_URL` allows the frontend origin.

Once both servers are running, open `http://localhost:3000`.

---

## Authentication & Authorization

MentorLagbe uses Better Auth for authentication and supports:

- Email/password authentication.
- Google OAuth.
- GitHub OAuth.
- Persistent authentication sessions.
- JWT-based access token verification.
- Role-based authorization.

### Roles

---

Role Access

---

`student` Browse tuition posts, apply, and
manage student activities

`tutor` Create and manage tuition posts,
review applications

`admin` Access administrative dashboards
and moderation features

---

Protected backend routes validate the authentication token.
Role-specific routes additionally verify the user's role before
performing the requested operation.

---

## Tuition & Application Lifecycle

### Tuition lifecycle

A tutor creates a tuition post and submits it for review. Where admin
approval is required, the post remains pending until an administrator
approves or rejects it. Tutors can manage their own tuition posts and
view their status.

### Application lifecycle

A student selects a suitable tuition and submits an application. The
backend prevents duplicate applications for the same student and
tuition. The tutor can review received applications and accept a
suitable applicant.

The backend uses a unique database index for the tuition/student
application combination to help enforce duplicate protection.

---

## Image Upload

MentorLagbe supports image uploads for user and tuition-related content.

- Tutors can upload tuition banner images.
- Authenticated users can upload profile images.
- Multer handles incoming multipart form data.
- The backend validates uploaded image types and applies a file-size
  limit.
- Uploaded images are hosted through the configured image hosting
  service.

Configure the image hosting API key in the backend environment before
using upload features.

---

## Pro Plan & Payments

MentorLagbe includes a Pro upgrade flow for eligible student and tutor
accounts.

The payment flow is designed around Stripe Checkout:

1.  An eligible user starts the Pro upgrade process.
2.  The frontend requests a checkout session from the backend.
3.  The backend creates a Stripe Checkout session.
4.  The user proceeds through the Stripe checkout page.
5.  Stripe sends payment events to the backend webhook endpoint.
6.  The backend processes the payment event and updates the relevant
    payment/plan state.
7.  Duplicate payment sessions are protected using a unique session
    identifier.

Configure the Stripe secret key and webhook signing secret before
enabling payment functionality. Use Stripe test credentials while
developing and testing.

> A working checkout integration does not by itself mean that a live
> production payment account is configured. Confirm the Stripe account,
> webhook endpoint, and production credentials before accepting real
> payments.

---

## Deployment

The current deployment uses:

Component Platform

---

Next.js frontend Vercel
Express backend Render
Database MongoDB Atlas

### Frontend deployment

1.  Import the frontend repository into Vercel.
2.  Configure the frontend environment variables.
3.  Deploy the project.
4.  Add the deployed frontend origin to the backend's allowed client URL
    configuration.

### Backend deployment

1.  Import the backend repository into Render.
2.  Set the build/install command to `npm install`.
3.  Set the start command to `npm start`.
4.  Add all required backend environment variables.
5.  Configure the deployed frontend URL in `CLIENT_URL`.
6.  Configure Google and GitHub OAuth callback URLs for the deployed
    backend.
7.  Configure the Stripe webhook endpoint if payment events are enabled.

---

## Security Notes

- Keep `.env` files out of version control.
- Never expose OAuth client secrets, Better Auth secrets, MongoDB
  credentials, or Stripe secret keys in frontend code.
- Only public configuration values should use the `NEXT_PUBLIC_`
  prefix.
- Validate authentication and authorization on the backend; hiding a
  frontend button is not access control.
- Keep OAuth callback URLs and CORS/client origins restricted to the
  intended application domains.
- Verify Stripe webhook signatures before processing payment events.
- Validate uploaded files on the server and enforce upload size
  limits.

---

## Future Improvements

Potential areas for future development include:

- Email notifications for application and tuition status updates.
- More advanced tuition search, filters, and sorting.
- Improved tutor discovery and profile reviews.
- Additional payment history and subscription management tools.
- More comprehensive automated tests.
- Expanded help documentation and a fully functional contact form
  submission workflow.

---

## Author

**Md Sakib Hasan (Ankon)**

- GitHub: [@mdsakiblabs](https://github.com/mdsakiblabs)
- Frontend: [MentorLagbe
  Client](https://github.com/mdsakiblabs/mentorlagbe-client)
- Backend: [MentorLagbe
  Server](https://github.com/mdsakiblabs/mentorlagbe-server)

---

```{=html}
<p align="center">
```

Built with care to make tutor-student connections easier.

```{=html}
</p>
```
