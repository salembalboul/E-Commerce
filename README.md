# E-Commerce Platform

A scalable e-commerce backend API built with NestJS, featuring authentication, payments, and real-time capabilities.

## Project Overview

This is a full-featured e-commerce backend system that provides robust functionality for online retail operations. The platform offers complete product management, user authentication, payment processing, and real-time communication capabilities.

## Architecture & Technology Stack

- Framework: NestJS with TypeScript
- Database: MongoDB with Mongoose ODM
- Authentication: JWT (JSON Web Tokens) with bcrypt encryption
- Payment Gateway: Stripe integration
- Cloud Storage: Cloudinary and AWS S3 for media management
- Email Service: Nodemailer for transactional emails
- Real-time Communication: Socket.io for live updates
- Data Validation: Class-validator and Zod schemas

## System Requirements

- Node.js version 18.0 or higher
- MongoDB database instance
- npm or yarn package manager
- Valid Stripe API keys for payment processing
- Cloudinary credentials for file storage

## Installation & Setup

### Prerequisites

Ensure Node.js and MongoDB are installed on your system.

### Installation Steps

```bash

# Clone the repository

git clone [https://github.com/salembalboul/social-Media-App.git]
cd ecommerce-app

# Install dependencies

npm install

# Configure environment variables

cp .env.example .env

# Edit .env with your configuration

# Run in development mode

npm run start:dev

# Build for production

npm run build

# Run in production mode

npm run start:prod
```

## Configuration

Create a .env file with the following variables:

- Database connection string
- JWT secret keys
- Stripe API keys
- Cloudinary/AWS credentials
- Email service configuration

## Project Structure
```bash
src/
├── module/
│ ├── user/              # User management & authentication
│ ├── product/           # Product catalog & inventory
│ ├── brand/             # Brand management
│ ├── category/          # Category hierarchy
│ ├── subCategory/       # Subcategory management
│ ├── cart/              # Shopping cart operations
│ ├── order/             # Order processing & management
│ └── coupon/            # Discount & coupon system
├── common/
│ └── service/           # Shared services
│     ├── stripe.service.ts      # Payment processing
│     ├── cloudinary.service.ts  # Image management
│     ├── s3.service.ts          # AWS S3 storage
│     └── token.service.ts       # JWT token management
├── DB/
│ └── models/            # Database models & schemas
│     ├── user.model.ts
│     ├── product.model.ts
│     ├── brand.model.ts
│     ├── category.model.ts
│     ├── subCategory.model.ts
│     ├── cart.model.ts
│     ├── order.model.ts
│     ├── coupon.model.ts
│     └── otp.model.ts
├── utils/
│ └── email.event.ts     # Email utilities & events
├── app.controller.ts    # Main application controller
├── app.service.ts       # Core application service
└── main.ts             # Application entry point
```

## API Endpoints

- Authentication: /auth - User registration, login, and token management
- Users: users - User profile management and operations
- Products: /products - Product CRUD operations and catalog management
- Brands: /brands - Brand management and operations
- Categories: /categories - Category hierarchy management

## Testing

```bash

# Run unit tests

npm run test

# Run test coverage

npm run test:cov

# Run e2e tests

npm run test:e2e
```
