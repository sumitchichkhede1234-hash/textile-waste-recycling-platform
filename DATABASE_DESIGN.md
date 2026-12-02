# Database Design

## 1. Database Name

`textile_recycling_db`

## 2. Database Overview

The database is designed for the AI-Based Textile Waste Recycling Exchange Platform. It stores user information, textile waste listings, listing images, recycler profiles, and exchange offers.

## 3. Database Tables

### 3.1 users

Stores registration details of factories, recyclers, and buyers.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary Key, Auto Increment |
| name | VARCHAR(100) | User name |
| email | VARCHAR(150) | Unique email |
| password | VARCHAR(255) | Hashed password |
| role | ENUM | factory, recycler, buyer |
| phone | VARCHAR(20) | Phone number |
| created_at | TIMESTAMP | Account creation time |

### 3.2 textile_listings

Stores textile waste listing details.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary Key |
| user_id | INT | Foreign Key referencing users(id) |
| title | VARCHAR(150) | Listing title |
| description | TEXT | Waste description |
| category | VARCHAR(100) | Textile category |
| quantity | DECIMAL(10,2) | Waste quantity |
| unit | VARCHAR(20) | Quantity unit |
| location | VARCHAR(150) | Waste location |
| expected_price | DECIMAL(10,2) | Expected price |
| status | ENUM | available, reserved, exchanged |
| created_at | TIMESTAMP | Listing creation time |

### 3.3 listing_images

Stores images associated with textile waste listings.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary Key |
| listing_id | INT | Foreign Key referencing textile_listings(id) |
| image_url | VARCHAR(500) | Image path or URL |
| uploaded_at | TIMESTAMP | Upload time |

### 3.4 recycler_profiles

Stores additional information about recyclers.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary Key |
| user_id | INT | Unique Foreign Key referencing users(id) |
| accepted_categories | TEXT | Accepted textile categories |
| location | VARCHAR(150) | Recycler location |
| capacity | DECIMAL(10,2) | Recycling capacity |
| created_at | TIMESTAMP | Profile creation time |

### 3.5 offers

Stores offers submitted by buyers for textile waste listings.

| Column | Data Type | Description |
|---|---|---|
| id | INT | Primary Key |
| listing_id | INT | Foreign Key referencing textile_listings(id) |
| buyer_id | INT | Foreign Key referencing users(id) |
| offered_price | DECIMAL(10,2) | Offered amount |
| message | TEXT | Buyer message |
| status | ENUM | pending, accepted, rejected |
| created_at | TIMESTAMP | Offer creation time |

## 4. Database Relationships

1. One user can create multiple textile listings.
2. One textile listing can have multiple images.
3. One user can have one recycler profile.
4. One textile listing can receive multiple offers.
5. One buyer can submit multiple offers.

## 5. Primary Keys and Foreign Keys

**Primary Keys:**
- users.id
- textile_listings.id
- listing_images.id
- recycler_profiles.id
- offers.id

**Foreign Keys:**
- textile_listings.user_id → users.id
- listing_images.listing_id → textile_listings.id
- recycler_profiles.user_id → users.id
- offers.listing_id → textile_listings.id
- offers.buyer_id → users.id

## 6. Database Technology

- Database: MySQL 8.0
- Database Design Tool: MySQL Workbench
- ORM planned for backend: Prisma

## 7. ER Diagram

The Entity Relationship Diagram (ERD) was generated using MySQL Workbench through the Reverse Engineer feature.

Model file: textile_recycling_db_model