# Fastor CRM Backend

A REST API backend for a Customer Relationship Management (CRM) system built with **Node.js**, **Express**, **MongoDB**, and **JWT authentication**.

## Features

* Employee registration and login with JWT authentication
* Public enquiry form (no authentication required)
* Fetch all unclaimed leads
* Claim a lead
* Fetch leads claimed by logged-in employee

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

## Project Structure

```
fastor-crm
│
├── controllers
│   ├── authController.js
│   └── enquiryController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   ├── Employee.js
│   └── Enquiry.js
│
├── routes
│   ├── auth.js
│   └── enquiry.js
│
├── .env
├── server.js
└── package.json
```

## API Endpoints

### Authentication

**Register Employee**

```
POST /api/auth/register
```

**Login Employee**

```
POST /api/auth/login
```

---

### Enquiry APIs

**Create Enquiry (Public API)**

```
POST /api/enquiry/form
```

**Fetch Unclaimed Leads**

```
GET /api/enquiry/unclaimed
```

**Claim Lead**

```
POST /api/enquiry/claim/:id
```

**Fetch Leads Claimed by Logged-in Employee**

```
GET /api/enquiry/my-leads
```

## Authentication

Protected routes require a JWT token in the header:

```
Authorization: Bearer YOUR_TOKEN
```

## Setup Instructions

1. Clone the repository

```
git clone https://github.com/yourusername/fastor-crm.git
```

2. Install dependencies

```
npm install
```

3. Create `.env` file

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fastor-crm
JWT_SECRET=yoursecretkey
```

4. Run the server

```
npx nodemon server.js
```

Server will start on:

```
http://localhost:5000
```
