# Software Requirements Specification (SRS)

## 1. Project Title

AI-Based Textile Waste Recycling Exchange Platform

## 2. Project Overview

The AI-Based Textile Waste Recycling Exchange Platform
is a web-based application that connects textile waste
generators, recyclers, and buyers through a common platform.

The system allows users to list textile waste, analyze
waste images using AI, find suitable recyclers, and
manage exchange offers.

## 3. User Roles

1. Factory / Waste Generator
2. Recycler
3. Buyer


## 4. Functional Requirements

### FR-01: User Registration
The system shall allow factories, recyclers, and buyers
to register using their name, email, password, and role.

### FR-02: User Login
The system shall allow registered users to log in
securely using their email and password.

### FR-03: User Profile
The system shall allow users to manage their profile
information.

### FR-04: Textile Waste Listing
The system shall allow factories to create textile
waste listings with title, description, category,
quantity, location, and expected price.

### FR-05: Image Upload
The system shall allow users to upload images
of textile waste.

### FR-06: Search and Filter
The system shall allow users to search and filter
available textile waste listings.

### FR-07: AI-Based Waste Analysis
The system shall analyze uploaded waste images
and descriptions to suggest textile categories
and visible conditions.

### FR-08: Recycler Matching
The system shall suggest suitable recyclers
based on waste category and location.

### FR-09: Offer Management
The system shall allow buyers to submit offers
for available textile waste listings.

### FR-10: Dashboard
The system shall provide users with a dashboard
to view relevant listings, offers, and activity.

## 5. Non-Functional Requirements

### NFR-01: Security
The system shall store passwords in hashed format
and protect authorized user operations.

### NFR-02: Performance
The system should respond to normal user requests
within a reasonable time.

### NFR-03: Usability
The system shall provide a simple and user-friendly
interface for all user roles.

### NFR-04: Reliability
The system shall store user and listing data
consistently and handle errors properly.

### NFR-05: Maintainability
The application shall use a modular structure
so that features can be updated easily.

### NFR-06: Scalability
The system should support adding more users
and textile waste listings in the future.

## 6. Project Scope

The project will provide a common web-based platform
for textile waste generators, recyclers, and buyers.

The system will include:

1. User registration and login.
2. Textile waste listing with images and details.
3. AI-based textile waste image and description analysis.
4. Recycler matching based on category and location.
5. Exchange offers and user dashboard.

## 7. Project Limitations

1. AI-based analysis will provide suggestions about
   textile waste categories and visible conditions.
2. AI analysis may not identify the exact fibre
   composition from an ordinary image.
3. Recycler matching will depend on the availability
   and accuracy of user-provided information.
4. The platform will not independently certify
   textile material quality or composition.

## 8. Expected Outcome

A functional web-based platform that connects textile
waste generators, recyclers, and buyers and supports
textile waste listing, AI-based analysis, recycler
matching, and exchange offers.