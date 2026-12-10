# Day 1 

# AI Usage Log

## Project Name
AI-Based Textile Waste Recycling Exchange Platform

## Student Information
- Student Name: Sumeet Chichkhede
- Department: Information Technology
- Semester: Sixth Semester 

## AI Usage Records

| Date | AI Tool | Purpose | AI Assistance | Student Contribution |
|---|---|---|---|---|
| 01-12-2026 | ChatGPT | Project Planning | Suggestions for project modules and objectives | Reviewed and selected the project scope |
| 01-12-2026 | ChatGPT | API Planning | Suggested REST API endpoints | Reviewed the API list for the proposal |
| 01-12-2026 | ChatGPT | Documentation | Assistance in preparing project proposal content | Reviewed and prepared the project document |
| 01-12-2026 | ChatGPT | GitHub Setup | Guidance for repository creation and README | Created the repository and uploaded README |

## Declaration

AI tools are being used as assistance for planning, learning, documentation, and development guidance. The student is responsible for understanding, reviewing, testing, and implementing the project.

This log will be updated throughout the project development process.

## Day 2 – Requirements Analysis and Database Design

Date: 2 December 2026

**AI Assistance Used:**

1. Guidance for preparing Software Requirements Specification (SRS).
2. Explanation of functional and non-functional requirements.
3. Guidance for designing the MySQL database structure.
4. Explanation of Primary Keys, Foreign Keys, and table relationships.
5. Assistance in planning five database tables:
   - users
   - textile_listings
   - listing_images
   - recycler_profiles
   - offers
6. Guidance for generating and verifying the EER diagram using MySQL Workbench.
7. Assistance in preparing database design and API specification documentation.

**My Work:**

1. Created the MySQL database `textile_recycling_db`.
2. Created all five database tables using MySQL Workbench.
3. Verified table structures and foreign key relationships.
4. Generated and saved the EER diagram.
5. Created SRS.md, DATABASE_DESIGN.md, and API_SPECIFICATION.md.
6. Reviewed and saved the project documentation.

**AI Contribution:** Planning guidance, explanations, and documentation assistance.

**Student Contribution:** Database implementation, verification, project decisions, and documentatio



## Day 3 – Backend Development and API Implementation

**Date:** 3 December 2026

### Student Work Performed
1. Set up the backend project using Node.js, Express.js and TypeScript.
2. Connected the backend application to the MySQL database using Prisma ORM.
3. Implemented User Registration API with input validation and secure password hashing using bcrypt.
4. Implemented User Login API with email and password verification and JWT token generation.
5. Created authentication middleware to verify JWT tokens and protect secured API routes.
6. Implemented role-based access control to allow only factory users to create and manage textile waste listings.
7. Developed Textile Waste Listing APIs to create, view, update and delete textile waste records.
8. Implemented ownership verification to ensure users can update or delete only their own listings.
9. Tested registration, login and listing APIs using Postman, including valid requests, invalid inputs, duplicate registration and unauthorized access.
10. Verified database connectivity and confirmed that API operations correctly interact with MySQL tables.
11. Organized backend files into controllers, routes, middleware and database configuration folders.

### AI Assistance Used
AI was used as a learning and development assistant to understand backend concepts, get coding guidance, troubleshoot errors, improve API security and validation, and learn how to test APIs using Postman. The student reviewed, implemented, tested and verified the code and functionality.

### Day 3 Outcome
Successfully implemented and tested the User Management and Textile Waste Listing modules with database connectivity, JWT authentication, role-based access control and CRUD operations.

## Day 4 – AI Textile Analysis and Recycler Matching

**Date:** 04 December 2026

### Tasks Completed
- Implemented AI-Based Textile Waste Analysis API using Gemini Vision.
- Integrated image upload functionality using Multer.
- Implemented image and description-based textile waste analysis.
- Configured Gemini API integration in the backend.
- Generated AI suggestions for textile waste category and visible condition.
- Added preliminary analysis confidence and AI disclaimer in the response.
- Implemented Recycler Matching API based on textile waste category and recycler location.
- Tested AI analysis and matching APIs using Postman.
- Verified successful Gemini Vision response with a sample textile waste image.
- Captured screenshots as project development evidence.

### APIs Developed and Tested
1. POST `/api/ai/analyze`
2. GET `/api/matches/:listingId`

### Tools Used
- Node.js
- Express.js
- TypeScript
- Prisma ORM
- MySQL
- Gemini Vision API
- Multer
- Postman
- ChatGPT for coding guidance, debugging, and documentation assistance

### AI Usage
AI tools were used for implementation guidance, API integration support, debugging, and documentation. Gemini Vision was integrated into the project for preliminary textile waste image analysis.

### AI Limitation
AI-generated category and visible-condition results are preliminary suggestions. Exact textile fibre composition and material properties cannot be reliably certified from an ordinary image.

### Outcome
Gemini Vision textile analysis and recycler matching functionalities were implemented and tested successfully.

**Status:** Completed

# AI Usage Log – Day 5

**Project:** TextileLoop AI – AI-Based Textile Waste Recycling Exchange Platform

**Day:** 5

## AI Tool Used
ChatGPT

## Objective
To assist in completing Module 5, exchange and offer management functionalities, remaining API development, backend integration and mid-point project review documentation.

## AI-Assisted Activities

1. Received guidance on textile waste exchange and offer management workflows.
2. Used AI assistance to understand recycler offer submission and factory-side offer management.
3. Received guidance for factory dashboard functionality and offer status handling.
4. Used AI assistance for backend integration and API testing workflow.
5. Received guidance for reviewing project progress and organizing GitHub commits.
6. Prepared Day 5 activity report and updated AI Usage Log.

## Sample AI Prompts

- "Help me implement textile waste exchange and offer management APIs using Node.js, Express, TypeScript, Prisma and MySQL."
- "Explain recycler offer submission and factory offer acceptance workflows."
- "Help me develop factory dashboard functionality for managing recycler offers."
- "Help me test backend API functionality using Postman."
- "Prepare a Day 5 mid-point progress report and AI Usage Log for my college project."

## AI Output / Assistance Received

- Exchange and offer management workflow suggestions.
- API implementation guidance.
- Factory dashboard functionality planning.
- Backend integration and testing guidance.
- Mid-point review and project documentation assistance.

## Student Verification

The implemented backend functionalities and API responses were tested and verified according to project requirements. AI-generated suggestions were reviewed and adapted to the existing project structure.

## Limitations

AI-generated suggestions may require modification according to the actual project implementation. Final coding, testing and verification were performed by the student.

**Day 5 AI Usage Status:** Updated


# Day 6 – AI Usage Log

**Project:** TextileLoop AI – Textile Waste Recycling Platform  
**Task:** Frontend Screens Connected with Backend APIs  
**Date:** Day 6

## AI Tool Used
ChatGPT

## Purpose of AI Usage
AI was used to assist with frontend development, React code improvements, API integration guidance, debugging, and organizing the frontend application screens.

## Prompts Used
1. Help connect React frontend screens with backend APIs.
2. Help debug frontend errors and improve existing React code.
3. Assist with designing and organizing dashboard screens for different user roles.
4. Help improve CSS styling and frontend user experience.
5. Explain Git commands for committing and pushing Day 6 work to GitHub.

## AI Assistance
- Assisted in reviewing and improving React frontend code.
- Helped with frontend styling and screen layout.
- Provided debugging suggestions for frontend issues.
- Guided the process of connecting frontend screens with backend functionality.
- Explained Git staging, commit, and push commands.

## Human Contribution
The project code was reviewed, modified, and tested by the student. AI suggestions were used as development assistance, and project decisions and implementation were handled by the student.

## Outcome
Frontend development and API integration work for Day 6 was carried out. Updated project files were prepared for GitHub commit and project documentation.

## Limitations
AI-generated suggestions may require manual verification. API integration, UI behavior, and code correctness must be tested in the local project environment.




# Day 7 Activity Report

**Project Name:** TextileLoop AI – Textile Waste Recycling Platform

**Day:** 7

**Task:** AI / Automation Integration, with Prompts and Outputs Logged

## 1. Objective
To integrate AI-based textile fabric classification and damage detection models into the TextileLoop AI platform and test their predictions for textile recycling recommendations.

## 2. Activities Completed
- Created a new Fabric Classification Model using Google Teachable Machine.
- Added 11 fabric classes: Cotton, Polyester, Denim, Wool, Silk, Linen, Nylon, Rayon, Acrylic, Blended, and Other.
- Trained and tested the fabric classification model using textile images.
- Exported and hosted the Fabric Model.
- Created a new Damage Detection Model using Google Teachable Machine.
- Added 8 condition classes: Good, Torn, Stained, Faded, Holes, Worn Out, Burnt, and Deformed.
- Trained and tested the damage detection model using textile condition images.
- Exported and hosted the Damage Detection Model.
- Integrated the new Fabric Model into the existing TextileLoop AI scanner.
- Integrated the new Damage Model into the existing scanner workflow.
- Preserved the existing image upload and camera scanner interface.
- Tested fabric classification and damage detection using sample textile images.
- Used AI-assisted guidance for model development, integration, and testing.

## 3. AI Model Details

**Fabric Classification Model**

Model URL: https://teachablemachine.withgoogle.com/models/Tw1ZIiMSl/

Purpose: To identify the fabric type from an uploaded textile image.

**Damage Detection Model**

Model URL: https://teachablemachine.withgoogle.com/models/8gYvx7wKl/

Purpose: To identify the condition of textile material and detect visible damage.

## 4. Testing Results

| Test Image | Expected Prediction | Reported Confidence |
|---|---|---|
| Denim Fabric | Denim | 99.5% |
| Torn Textile | Torn | 79% |
| Stained Textile | Stained | 76% |

The models successfully identified the reported sample images. Further testing with varied real textile images is required to evaluate overall model performance.

## 5. Technology Used
- Google Teachable Machine
- TensorFlow.js
- React
- JavaScript
- AI Image Classification
- AI-assisted development and testing
- Git and GitHub

## 6. Outcome
Two new hosted AI models were created and integrated into the TextileLoop AI scanner workflow. Fabric classification and textile condition detection were tested using sample images. The AI scanner provides an additional feature to support textile identification and recycling recommendations.

## 7. Future Scope
- Improve model performance using a larger and more diverse dataset.
- Test hybrid predictions combining fabric type and textile condition.
- Improve recycling recommendations based on fabric and damage.
- Continue testing with real textile waste images.

# DAY 8 – AI USAGE & TESTING LOG
## TextileLoop AI – Textile Waste Recycling Platform

**Project Name:** TextileLoop AI  
**Project Type:** AI-Based Textile Waste Recycling Platform  
**Day:** 8  
**Activity:** Testing, Debugging and Bug Fixing

---

## 1. Objective

The objective of Day 8 was to test the developed TextileLoop AI web application, identify functional errors, resolve issues, and verify the working status of the main application modules.

AI tools were used to assist with debugging, error analysis, and test case preparation.

## 2. AI Tools Used

| AI Tool | Purpose |
|---|---|
| ChatGPT | Debugging, test case preparation, error analysis |
| Google Gemini | AI-based suggestions and assistance |
| Groq API | Testing chatbot functionality |

## 3. Testing Activities

| Sr. No. | Module | Testing Activity | Result |
|---|---|---|---|
| 1 | User Registration | Tested new user registration | Passed |
| 2 | User Login | Tested login with registered account | Passed |
| 3 | Backend API | Verified API requests and responses | Passed |
| 4 | Database | Checked database connectivity through application functionality | Passed after configuration fixes |
| 5 | AI Chatbot | Tested chatbot endpoint and responses | Working |
| 6 | Frontend | Verified application screens and API connectivity | Working |
| 7 | Deployment | Checked deployed backend availability | Passed |

## 4. AI Prompts Used

**Prompt 1:**

"Help me prepare test cases for my TextileLoop AI textile waste recycling platform, including registration, login, chatbot, API, and database testing."

**Prompt 2:**

"Analyze the following backend error logs and identify the cause of the registration and login failures."

**Prompt 3:**

"My Prisma database connection is failing on Render. Help me debug the connection pool error and deployment configuration."

**Prompt 4:**

"Help me identify the cause of the JWT_SECRET missing error during login and resolve the authentication issue."

**Prompt 5:**

"My AI chatbot is returning an API authentication error. Help me debug the Groq API configuration."

## 5. Bugs Identified and Resolved

| Bug / Issue | Resolution |
|---|---|
| Database connection pool error | Database configuration and connection troubleshooting |
| Invalid database connection URL | Corrected deployment database configuration |
| Missing JWT_SECRET | Configured JWT secret in environment variables |
| Groq API invalid key | Reviewed API key configuration |
| Backend deployment errors | Reviewed Render logs and deployment configuration |

## 6. Testing Outcome

The following application functions were verified:

- User registration
- User login
- Database operations through authentication
- Backend API connectivity
- AI chatbot endpoint
- Live backend deployment

The application was tested after configuration changes and the main functionality was confirmed to be working.

## 7. Conclusion

Day 8 focused on application testing, error identification, and debugging.

AI tools assisted in analyzing technical errors and preparing testing documentation. After resolving the identified configuration issues, the main application functions were tested successfully.

**Status: Testing and debugging completed.**

**Submitted as part of Day 8 project documentation.**

# FINAL AI USAGE LOG

## TextileLoop AI – Textile Waste Recycling Platform

**Project Name:** TextileLoop AI
**Project Type:** AI-Based Textile Waste Recycling Platform
**Development Period:** 10 Working Days
**Log Submission:** Day 9
**Purpose:** Documentation of AI assistance used during project development, debugging, deployment, and testing.

---

## 1. Objective of AI Usage

AI tools were used during the development of TextileLoop AI to support coding, debugging, deployment configuration, and documentation.

The objective was to improve development efficiency, identify technical errors, and assist in building a functional web-based textile waste recycling platform.

## 2. AI Tools Used

| AI Tool       | Purpose                                                                 |
| ------------- | ----------------------------------------------------------------------- |
| ChatGPT       | Coding assistance, debugging, deployment troubleshooting, documentation |
| Google Gemini | AI-based assistance and experimentation                                 |
| Groq API      | AI chatbot integration and conversational responses                     |

## 3. AI Usage Log

| Sr. No. | Development Task          | Prompt / AI Assistance                                                            | Output / Result                                              | Verification                                         |
| ------- | ------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------- |
| 1       | Backend Development       | Assistance with backend setup and API implementation                              | Backend routes and API structure                             | API testing                                          |
| 2       | Authentication            | Assistance with registration and login errors                                     | Authentication debugging guidance                            | Register and login tested                            |
| 3       | Database Connection       | Help identifying Prisma and MySQL connection issues                               | Database configuration troubleshooting                       | Registration and login tested after configuration    |
| 4       | Environment Configuration | Help configuring deployment environment variables                                 | Guidance for DB credentials and JWT secret configuration     | Deployment logs checked                              |
| 5       | Deployment                | Assistance with deploying Node.js backend on Render                               | Deployment troubleshooting and configuration                 | Live backend URL verified                            |
| 6       | AI Chatbot Integration    | Help troubleshooting Groq API authentication                                      | API key error identified and configuration guidance provided | Chatbot endpoint tested                              |
| 7       | Gemini Configuration      | Assistance identifying missing Gemini API key                                     | Missing environment variable identified                      | Configuration reviewed                               |
| 8       | Testing and Debugging     | Assistance in interpreting server logs and errors                                 | Error identification and debugging suggestions               | Register, login and application functionality tested |
| 9       | Documentation             | Assistance in preparing project README, testing report and AI usage documentation | Documentation structure and content                          | Final documentation review                           |

## 4. Sample AI Prompts Used

**Prompt 1: Backend Deployment**

"Help me deploy my Node.js and Prisma backend on Render and identify the environment variables required for deployment."

**Prompt 2: Database Debugging**

"Analyze this Prisma MySQL connection error and help me identify why registration and login are failing."

**Prompt 3: Authentication Debugging**

"My login API is returning an internal server error. Analyze the logs and help me resolve the JWT_SECRET configuration issue."

**Prompt 4: AI Chatbot Integration**

"My AI chatbot is returning a 401 Invalid API Key error. Help me troubleshoot the Groq API configuration."

**Prompt 5: Final Testing**

"Help me prepare a testing report and verify the main functionality of my textile waste recycling platform."

## 5. Human Verification and Contribution

AI assistance was used as a supporting development tool.

The developer performed the following activities:

- Reviewed the AI-generated suggestions.
- Implemented and configured the application.
- Managed database and environment configurations.
- Tested registration and login functionality.
- Checked backend deployment logs.
- Verified application functionality after resolving errors.
- Reviewed the final implementation before submission.

## 6. Limitations of AI Usage

- AI-generated suggestions may require modification according to the project structure.
- API keys and credentials must be configured securely by the developer.
- AI-generated code cannot be considered correct without testing.
- Deployment and database errors require actual environment verification.
- AI assistance does not replace developer responsibility for implementation and validation.

## 7. Final Outcome

AI assistance contributed to debugging, backend deployment, API configuration, chatbot troubleshooting, and documentation preparation.

The TextileLoop AI platform was deployed on Render, and registration, login, and the application's main functionality were tested successfully by the developer.

## 8. Conclusion

AI tools were used responsibly as development and debugging assistants throughout the project.

The final application implementation, configuration, testing, and verification were carried out by the developer. AI assistance improved problem-solving efficiency and supported the successful development and deployment of TextileLoop AI.

**Submitted as part of Day 9 project documentation.**


