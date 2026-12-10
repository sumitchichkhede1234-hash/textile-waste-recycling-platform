# API Specification

## 1. Project Name

AI-Based Textile Waste Recycling Exchange Platform

## 2. API Overview

The backend APIs will allow users to register, log in, manage textile waste listings, analyze waste using AI, find suitable recyclers, and submit offers.

Base URL: `https://textile-waste-recycling-platform.onrender.com/api`

## 3. API Endpoints

### 3.1 User Registration

- Method: POST
- Endpoint: `/auth/register`
- Purpose: Register a new factory, recycler, or buyer.
- Request Body:
  - name
  - email
  - password
  - role
- Response: Registration confirmation.

### 3.2 User Login

- Method: POST
- Endpoint: `/auth/login`
- Purpose: Authenticate registered users.
- Request Body:
  - email
  - password
- Response: Authentication token and user details.

### 3.3 Create Textile Waste Listing

- Method: POST
- Endpoint: `/listing`
- Purpose: Create a new textile waste listing.
- Request Body:
  - title
  - description
  - category
  - quantity
  - unit
  - location
  - expected_price
- Response: Created listing details.

### 3.4 Get All Textile Waste Listings

- Method: GET
- Endpoint: `/listing`
- Purpose: Retrieve available textile waste listings.
- Response: List of textile waste records.

### 3.5 Get Listing by ID

- Method: GET
- Endpoint: `/listing/:id`
- Purpose: Retrieve details of a specific listing.
- Response: Listing details.

### 3.6 AI-Based Textile Waste Analysis

- Method: POST
- Endpoint: `/ai/analyze`
- Purpose: Analyze uploaded textile waste images and descriptions.
- Request Body: Image and description.
- Response: Suggested textile category and visible condition.

### 3.7 Recycler Matching

- Method: GET
- Endpoint: `/matches/:listingId`
- Purpose: Find suitable recyclers based on category and location.
- Response: Matching recycler details.

### 3.8 Create Offer

- Method: POST
- Endpoint: `/offers`
- Purpose: Allow buyers to submit offers for textile waste listings.
- Request Body:
  - listing_id
  - offered_price
  - message
- Response: Offer confirmation.

## 4. API Technology

- Backend: Node.js
- Framework: Express.js
- Authentication: JWT
- Password Security: bcrypt
- Database: MySQL
- ORM: Prisma

## 5. API Status

The above endpoints are planned for implementation. They will be developed and tested during backend development.