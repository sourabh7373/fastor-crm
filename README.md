# Fastor CRM Backend

A REST API backend for a Customer Relationship Management (CRM) system built with **Node.js**, **Express**, **MongoDB**, and **JWT authentication**.

## Features

- Employee registration and login with JWT authentication
- Public enquiry form (no authentication required)
- Fetch all unclaimed leads
- Claim a lead
- Fetch leads claimed by logged-in employee

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure

fastor-crm
│
├── controllers
│ ├── authController.js
│ └── enquiryController.js
│
├── middleware
│ └── authMiddleware.js
│
├── models
│ ├── Employee.js
│ └── Enquiry.js
│
├── routes
│ ├── auth.js
│ └── enquiry.js
│
├── server.js
└── .env