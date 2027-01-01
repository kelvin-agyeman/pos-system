# VIN POS System

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org) [![Express](https://img.shields.io/badge/Express-5.x-blue.svg)](https://expressjs.com) [![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6.svg)](https://www.typescriptlang.org) [![React](https://img.shields.io/badge/React-19.x-61DAFB.svg)](https://react.dev) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1.svg)](https://www.postgresql.org) [![Prisma](https://img.shields.io/badge/Prisma-7.x-2D3748.svg)](https://www.prisma.io) [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> VIN POS System is a full-stack point-of-sale platform for retail checkout, inventory management, customer loyalty, sales tracking, and payment processing. It provides role-specific interfaces for administrators and cashiers, with secure authentication and atomic PostgreSQL transactions.

## Overview

VIN POS System addresses the workflow of recording in-store purchases, maintaining stock, tracking customers, and monitoring sales. The application provides an administrator dashboard, product and customer management, cashier checkout, payment verification, sales history, user management, and printable or downloadable receipts.

The application supports two main roles: administrators and cashiers. Administrators can monitor product, sales, revenue, and user data, while cashiers can process purchases, manage customers, and view their own sales history. Cash payments are validated locally, and mobile-money or card payments are verified with Paystack before a sale is recorded.

The system uses signed HTTP-only JWT cookies, refresh-token tracking, role-based route protection, Zod request validation, bcrypt password hashing, account lockout protection, Brevo transactional emails, rate limiting, Helmet security headers, Prisma ORM, and Swagger documentation.

## Live Demo

- **Application:** [VIN POS System](https://vin-pos-system.vercel.app)
- **API:** [Backend API](https://vin-pos-system.onrender.com)
- **API Documentation:** [Swagger Documentation](https://vin-pos-system.onrender.com/api-docs)

## Screenshots

### Login

![Login](./screenshots/POS-System-Login.png)

### Point of Sale

![Point of Sale](./screenshots/POS-System-Point-of-Sale.png)

### Administrator Dashboard

![Administrator Dashboard](./screenshots/POS-System-Admin-Dashboard.png)

### Product Management

![Product Management](./screenshots/POS-System-Product-Management.png)

### Customer Management

![Customer Management](./screenshots/POS-System-Customer-Management.png)

### Sales History

![Sales History](./screenshots/Sales-History.png)

### Sales Receipt

![Sales Receipt](./screenshots/Receipt-Page.png)

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [API Documentation](#api-documentation)
- [Authentication and Security](#authentication-and-security)
- [Application Workflow](#application-workflow)
- [Database Design](#database-design)
- [Testing](#testing)
- [Deployment](#deployment)
- [Available Scripts](#available-scripts)
- [Future Improvements](#future-improvements)
- [Contributions](#contributions)
- [Author](#author)
- [License](#license)

---

# Features

VIN POS System provides functionality for administrators and cashiers.

## Authentication and Authorization

- User registration with email verification.
- Resend-verification-email workflow with cooldown rate limiting.
- Username and password login.
- Dual JWT authentication using signed `accessToken` and `refreshToken` HTTP-only cookies.
- Persistent refresh-token records per login session.
- Forgot-password and reset-password workflows using transactional email.
- Account lockout after repeated failed login attempts.
- Role-based access control for administrator-only resources.
- Secure logout and cookie removal.
- Centralized rate limiting on authentication and email endpoints.

## Cashier Features

- View the authenticated cashier profile.
- Add products to a checkout cart.
- Search the available product catalogue.
- Select or leave a customer unassigned for a walk-in sale.
- Search and select registered customers.
- Process cash purchases with automatic change calculation.
- Process mobile-money or card payments through Paystack.
- View personal sales history.
- View and print or download PDF receipts.
- Update the authenticated user's password.

## Administrator Features

- View total products, sales, users, and revenue.
- Monitor a revenue overview chart.
- View low-stock product alerts.
- Add, search, view, update, and delete products.
- Register and search customers.
- View all customer loyalty points.
- Monitor all sales and payment details.
- View registered users and their roles.
- Update user details and roles.
- Delete users with safe handling of historical sales records.

## Product and Inventory Features

- Validate products with Zod schemas.
- Prevent duplicate product names.
- Search and filter products by name, category, and price range.
- Track product stock quantities.
- Decrement stock atomically during checkout.
- Reject sales when requested quantities exceed available stock.

## Customer and Loyalty Features

- Register customers with a unique phone number and optional email.
- List customers ordered by registration date.
- Search customers by name, email, or phone.
- Award loyalty points automatically for customer-linked sales.
- Calculate loyalty points from completed sales at one point per ₵10 spent.

## Sales and Payment Features

- Support `CASH`, `MOBILE_MONEY`, and `CREDIT_CARD` payment methods.
- Calculate cart totals and cash change.
- Verify Paystack transactions before storing digital-payment sales.
- Create sales, sales items, stock updates, and loyalty updates atomically through Prisma transactions.
- View individual sale details.
- View itemized sale lines and payment references.

## System Features

- React 19 frontend with React Router and TanStack Query.
- Express 5 REST API mounted under `/api/v1`.
- PostgreSQL relational database managed with Prisma 7.
- Interactive Swagger/OpenAPI documentation at `/api-docs`.
- Helmet HTTP security headers and credentials-enabled CORS.
- Centralized request validation and error handling.
- Jest testing configuration.

---

# Technology Stack

The project uses the following technologies and services.

## Frontend

| Technology            | Purpose                                    |
| --------------------- | ------------------------------------------ |
| React 19              | User interface development                 |
| React Router          | Client-side routing and route loaders      |
| TanStack Query        | Server-state and API data management       |
| Axios                 | HTTP communication with the backend        |
| Styled Components     | Component-scoped styling                   |
| Recharts              | Administrator revenue charts               |
| Paystack Inline JS    | Mobile-money and card checkout             |
| jsPDF and html2canvas | Receipt PDF generation                     |
| Day.js                | Date and time formatting                   |
| React Toastify        | Application notifications                  |
| Lucide React          | Interface icons                            |
| Vite                  | Development server and production bundling |

## Backend

| Technology         | Purpose                                       |
| ------------------ | --------------------------------------------- |
| Node.js            | JavaScript runtime environment                |
| Express.js         | REST API framework                            |
| TypeScript         | Backend type safety                           |
| PostgreSQL         | Relational database                           |
| Prisma ORM         | Typed database access and transactions        |
| Zod                | Request validation                            |
| JSON Web Tokens    | Cookie-based authentication                   |
| bcryptjs           | Password hashing                              |
| Brevo API          | Verification, reset, and transactional emails |
| Paystack API       | Digital payment verification                  |
| Helmet             | HTTP security headers                         |
| CORS               | Cross-origin request configuration            |
| Express Rate Limit | Authentication and abuse protection           |
| Swagger / OpenAPI  | Interactive API documentation                 |

## Development and Testing

| Technology       | Purpose                          |
| ---------------- | -------------------------------- |
| Git              | Version control                  |
| npm              | Dependency and script management |
| tsx              | Development TypeScript runner    |
| tsup             | Production TypeScript bundling   |
| Jest and ts-jest | Backend testing                  |

---

# System Architecture

VIN POS System follows a **layered full-stack architecture** with a React frontend and an Express REST API.

Its major components include:

- **Presentation Layer:** React pages provide administrator and cashier interfaces.
- **Routing Layer:** React Router manages dashboard navigation, loaders, and role redirects.
- **API Layer:** Express routes expose versioned endpoints under `/api/v1`.
- **Authentication Middleware:** Signed cookie verification and role checks protect API resources.
- **Validation Middleware:** Zod schemas validate incoming registration, user, product, customer, and sale data.
- **Controller Layer:** Controllers map HTTP requests to service operations.
- **Service Layer:** Services implement authentication, inventory, customer, user, sale, email, and payment logic.
- **Data Access Layer:** Prisma 7 and the PostgreSQL adapter execute typed queries and atomic transactions.
- **Database Layer:** PostgreSQL stores users, refresh tokens, customers, products, sales, and sales items.
- **Documentation Layer:** Swagger UI serves the OpenAPI document from `/api-docs`.

The frontend sends credential-enabled requests to the backend through an Axios wrapper. The backend authenticates the request, validates it, applies role authorization where required, executes Prisma operations, and returns structured responses.

---

# Project Structure

```text
pos-system/
|
|-- client/                         # React frontend
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |   |-- icons/
|   |   |   |-- images/
|   |   |   `-- wrappers/
|   |   |-- components/
|   |   |-- pages/
|   |   |   |-- Login.jsx
|   |   |   |-- AdminDashboard.jsx
|   |   |   |-- POS.jsx
|   |   |   |-- Products.jsx
|   |   |   |-- Customers.jsx
|   |   |   |-- Sales.jsx
|   |   |   |-- CashierSales.jsx
|   |   |   |-- Users.jsx
|   |   |   `-- Receipt.jsx
|   |   |-- utils/
|   |   |   `-- customFetch.js
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- .env
|   |-- package.json
|   `-- vite.config.js
|
|-- server/                         # Express backend
|   |-- prisma/
|   |   |-- migrations/
|   |   |-- schema.prisma
|   |   `-- seed.ts
|   |-- src/
|   |   |-- controllers/
|   |   |-- docs/
|   |   |   `-- swagger.yaml
|   |   |-- lib/
|   |   |   `-- prisma.ts
|   |   |-- middleware/
|   |   |-- routes/
|   |   |-- services/
|   |   |   |-- auth/
|   |   |   |-- customer/
|   |   |   |-- email/
|   |   |   |-- payment/
|   |   |   |-- product/
|   |   |   |-- sale/
|   |   |   `-- user/
|   |   |-- types/
|   |   |-- utils/
|   |   |-- validators/
|   |   `-- app.ts
|   |   `-- server.ts
|   |-- generated/
|   |-- .env
|   |-- jest.config.ts
|   |-- package.json
|   |-- prisma.config.ts
|   `-- tsconfig.json
|
|-- screenshots/
|-- .gitignore
|-- README.md
`-- LICENSE
```

---

# Prerequisites

Ensure the following are available before setting up the project:

- Node.js v22 or later.
- npm v10 or later.
- Git.
- A PostgreSQL database or hosted PostgreSQL connection string.
- A Brevo account and verified sender credentials for verification, reset, and transactional emails.
- A Paystack account and secret/public test or live credentials.
- A deployed or local frontend origin for CORS configuration.

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/kelvin-agyeman/pos-system.git
```

## 2. Navigate to the Project Directory

```bash
cd pos-system
```

## 3. Install Backend Dependencies

```bash
cd server
npm install
```

## 4. Install Frontend Dependencies

Open another terminal from the project root, then run:

```bash
cd client
npm install
```

## 5. Configure PostgreSQL and Prisma

Create or select a PostgreSQL database, then configure `DATABASE_URL` inside `server/.env`.

From the `server/` directory, generate Prisma Client and apply migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

To seed the database when a seed workflow is needed:

```bash
npx prisma db seed
```

## 6. Configure Environment Variables

Create the required `.env` files and provide the credentials and configuration values described in [Environment Variables](#environment-variables).

## 7. Run the Application

Start the backend and frontend using the commands in [Running the Project](#running-the-project).

---

# Environment Variables

Create a `.env` file inside the `server/` directory.

```env
# Application
NODE_ENV=development
PORT=3000

# PostgreSQL / Prisma
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME

# Authentication
JWT_SECRET=
COOKIE_SECRET=

# Frontend
CLIENT_URL=

# Email - Brevo
BREVO_API_KEY=
BREVO_SENDER_EMAIL=

# Payments - Paystack
PAYSTACK_SECRET_KEY=
```

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=
VITE_PAYSTACK_PUBLIC_KEY=
```

### Environment Variable Reference

| Variable                   | Description                                                                    | Required                |
| -------------------------- | ------------------------------------------------------------------------------ | ----------------------- |
| `NODE_ENV`                 | Application environment (`development` or `production`)                        | Yes                     |
| `PORT`                     | Port used by the backend server                                                | Yes, defaults to `3000` |
| `DATABASE_URL`             | PostgreSQL connection string used by Prisma and `pg`                           | Yes                     |
| `JWT_SECRET`               | Secret used to sign and verify access and refresh JWTs                         | Yes                     |
| `COOKIE_SECRET`            | Secret used to sign cookies                                                    | Yes                     |
| `CLIENT_URL`               | Frontend origin allowed by CORS                                                | Yes                     |
| `BREVO_API_KEY`            | Brevo API key used for verification, password-reset, and transactional emails  | Yes, for email features |
| `BREVO_SENDER_EMAIL`       | Verified Brevo sender email address                                            | Yes, for email features |
| `PAYSTACK_SECRET_KEY`      | Paystack secret key used to verify digital-payment transactions on the backend | Yes, for Paystack sales |
| `VITE_API_URL`             | Backend API origin used by the production frontend                             | Yes in production       |
| `VITE_PAYSTACK_PUBLIC_KEY` | Paystack public key used to initialize checkout in the browser                 | Yes, for Paystack sales |

> Replace every placeholder with actual credentials locally. Never commit real database credentials, JWT secrets, Brevo keys, or Paystack keys.

---

# Running the Project

Run the backend and frontend in separate terminals.

## Backend

From the `server/` directory:

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

The backend uses port `3000` by default.

## Frontend

From the `client/` directory:

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

The Vite frontend normally runs at `http://localhost:5173`.

---

# API Documentation

The backend API is documented using Swagger / OpenAPI.

## Development

```text
http://localhost:3000/api-docs
```

## Production

```text
https://vin-pos-system.onrender.com/api-docs
```

**Deployed documentation:** [Swagger Documentation](https://vin-pos-system.onrender.com/api-docs)

**API base URL:** [Backend API](https://vin-pos-system.onrender.com)

### Main API Modules

| Module         | Description                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------- |
| Authentication | Registration, email verification, login, logout, password reset, and verification-email workflows |
| Users          | Current profile, administrator user listing, user updates, password changes, and deletion         |
| Customers      | Customer registration and customer lookup                                                         |
| Products       | Product creation, listing, filtering, retrieval, updates, and deletion                            |
| Sales          | Cash sales, Paystack verification, store-wide sales, cashier sales, and sale retrieval            |

All API routes are mounted under `/api/v1`.

---

# Authentication and Security

VIN POS System uses signed JWTs, HTTP-only cookies, refresh-token records, and role-based authorization to protect application resources.

Implemented security mechanisms include:

- Password hashing with bcrypt.
- Signed `accessToken` and `refreshToken` HTTP-only cookies.
- Refresh-token validation against persisted Prisma `Token` records.
- Separate `ADMIN` and `CASHIER` authorization roles.
- Zod request schemas for API validation.
- Email-verification and password-reset tokens with expiration handling.
- Account lockout after repeated failed login attempts.
- Credentials-enabled CORS limited to the configured frontend origin.
- Helmet middleware for secure HTTP headers.
- Express rate limiting on authentication and email-request endpoints.
- Centralized request validation and error handling.
- Paystack secret-key verification on the backend only.
- Production-only secure and cross-site cookie settings.

---

# Application Workflow

## User Authentication

1. A user registers through the authentication API.
2. The server creates the account and sends an email-verification message through Brevo.
3. The user verifies the account using the verification token.
4. The user signs in with a username and password.
5. The server issues signed access and refresh JWT cookies and stores refresh-token session data.
6. Protected routes verify the access token or refresh the session using a valid persisted refresh token.

## Cashier Checkout

1. The cashier opens the POS page.
2. Available products are loaded from PostgreSQL through Prisma.
3. The cashier searches for products and adds them to the cart.
4. The cashier optionally selects a registered customer.
5. For cash payment, the server verifies available stock and that cash supplied covers the total.
6. For mobile money or card payment, Paystack opens in the browser and the backend verifies the returned reference.
7. Prisma creates the sale and sales items, decrements stock, and updates customer loyalty points in one transaction.
8. The cashier is redirected to the receipt page.

## Cashier Sales History

1. The authenticated cashier requests `/api/v1/sales/my-sales`.
2. The server returns sales associated with the current user.
3. The frontend displays payment, customer, total, change, and estimated loyalty details.

## Administrator Monitoring

1. The administrator signs in and is redirected to the dashboard.
2. The dashboard loads product, sales, and user summaries.
3. The administrator can monitor revenue, low-stock products, inventory, customers, sales, and accounts.

---

# Database Design

VIN POS System uses **PostgreSQL** for relational data storage and **Prisma ORM** for schemas, migrations, typed queries, and transactions.

### Main Models

- **User:** Identity, credentials, role, email verification, password-reset fields, login-security fields, active/deleted flags, and timestamps.
- **Token:** Refresh-token value, IP address, user agent, validity, owner, and timestamps.
- **Customer:** Identity, unique phone and email, loyalty points, sales, and timestamps.
- **Product:** Name, price, quantity, category, sales items, and timestamps.
- **Sale:** Total amount, payment method, cash values, Paystack reference, cashier, optional customer, sales items, and timestamps.
- **SalesItem:** Quantity and unit price for a product within a sale.

### Relationships

- A user can create multiple sales.
- A user can have multiple refresh-token records.
- A customer can be associated with multiple sales.
- A product can appear in multiple sales items.
- A sale belongs to one cashier and optionally one customer.
- A sale contains multiple sales items.
- User deletion is protected when sales exist, preserving historical sale records.

---

# Testing

The application can be evaluated through functional checks of its main modules and workflows.

### Testing Areas

- **UI Testing:** Login, role redirects, POS checkout, product forms, customer forms, tables, receipts, and navigation.
- **Database Testing:** PostgreSQL migration, user, token, customer, product, sale, and sales-item operations.
- **Authentication Testing:** Login, logout, cookie handling, refresh tokens, verification, password reset, and role protection.
- **Inventory Testing:** Duplicate products, stock validation, and stock decrements.
- **Payment Testing:** Cash change calculation and Paystack reference verification.
- **Loyalty Testing:** Loyalty-point calculations for customer-linked sales.
- **Integration Testing:** Communication between React, Express, Prisma, PostgreSQL, Brevo, and Paystack.
- **System Testing:** Complete registration, login, checkout, receipt, and administrator monitoring workflows.

### Automated Testing

Jest and ts-jest are configured in the server.

```bash
cd server
npm test
```

The repository currently does not contain a populated automated test suite. Functional API testing can be performed with Swagger or an API client such as Postman.

---

# Deployment

The application components can be deployed using the following platforms:

| Component | Platform | URL                                                 |
| --------- | -------- | --------------------------------------------------- |
| Frontend  | Vercel   | [VIN POS System](https://vin-pos-system.vercel.app) |
| Backend   | Render   | [Backend API](https://vin-pos-system.onrender.com)  |
| Database  | Neon     | Hosted PostgreSQL database                          |

### Deployment Notes

- Configure production environment variables in the frontend and backend hosting dashboards.
- Set `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_API_URL` to the deployed backend API origin.
- Set `VITE_PAYSTACK_PUBLIC_KEY` in the frontend build environment.
- Set `PAYSTACK_SECRET_KEY` only in the backend environment.
- Use HTTPS in production so secure, HTTP-only, cross-site cookies work correctly.
- Configure a verified sender email address and Brevo API key for account emails.
- Ensure the deployed backend can connect to the hosted PostgreSQL database.
- Run `npx prisma generate` and `npx prisma migrate deploy` during backend setup or deployment.

---

# Available Scripts

## Backend

| Command         | Description                                                  |
| --------------- | ------------------------------------------------------------ |
| `npm run dev`   | Starts the backend in watch mode with `tsx`                  |
| `npm run build` | Bundles the backend with `tsup` and copies Swagger documents |
| `npm start`     | Starts the compiled production server                        |
| `npm test`      | Runs the Jest test suite                                     |

## Frontend

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Creates the production frontend build |
| `npm run lint`    | Runs ESLint                           |
| `npm run preview` | Serves the production build locally   |

See `client/package.json` and `server/package.json` for the complete and current script definitions.

---

# Future Improvements

Potential future enhancements include:

- A populated automated unit and integration test suite.
- Product image management and receipt branding.
- Low-stock notifications and reorder thresholds.
- Sales filtering, pagination, refunds, and returns.
- Daily, weekly, and monthly analytics reports.
- PDF receipt templates with store and tax information.
- CSV or spreadsheet imports for products and customers.
- Audit logs for administrator and inventory changes.
- Docker containerization.
- CI/CD pipeline integration.
- Offline checkout support.
- Role and permission management in the frontend.

---

# Contributions

Contributions, suggestions, and bug reports are welcome.

To contribute:

1. Fork the repository.
2. Create a branch for your changes.
3. Implement your changes and test them.
4. Commit your changes with a descriptive commit message.
5. Open a pull request describing your contribution.

---

# Author

**Kelvin Oppong Agyeman**

Software Engineer | Backend Development

- **GitHub:** [GitHub Profile](https://github.com/kelvin-agyeman)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/kelvin-agyeman-83b2142a7)
- **Email:** kelvinagyeman11@gmail.com

---

# License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
