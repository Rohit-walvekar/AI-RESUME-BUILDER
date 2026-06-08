# RESUMIFY: AI-Powered Resume Builder - Project Documentation

## 1. Introduction

### 1.1 Introduction
Resumify is a modern, web-based AI Resume Builder designed to simplify the process of creating professional, ATS-friendly resumes. In today's competitive job market, having a well-structured resume is crucial. Resumify leverages the MERN stack (MongoDB, Express, React, Node.js) and AI capabilities to provide users with a seamless experience in generating high-quality resumes tailored to their career goals.

### 1.2 Existing System
The traditional way of creating resumes involves manual formatting in word processors like Microsoft Word or Google Docs.
- **Manual Formatting:** Users often struggle with layout, margins, and font consistency.
- **Time Consuming:** Designing a resume from scratch takes significant effort.
- **Lack of Guidance:** Traditional tools don't provide real-time suggestions or AI-driven enhancements.
- **Storage Issues:** Managing multiple versions of resumes locally can be disorganized.

### 1.3 Scope of System
The scope of Resumify includes:
- **User Authentication:** Secure login and registration for users to save their data.
- **Resume Management:** Create, update, delete, and duplicate resumes.
- **Dynamic Form Building:** Modular sections for Personal Info, Experience, Education, Projects, and Skills.
- **Template Selection:** Multiple professional templates (Modern, Creative, Classic) with customizable accent colors.
- **Real-time Preview:** Live side-by-side preview of the resume as the user types.
- **Image Integration:** Profile picture upload with cropping functionality.

### 1.4 Operating Environment-Hardware and Software

#### Hardware Requirements:
- **Processor:** Intel i3 or higher (or equivalent).
- **RAM:** 4GB minimum (8GB recommended).
- **Storage:** 500MB of free disk space for local development.
- **Internet:** Required for AI features and cloud database access.

#### Software Requirements:
- **Operating System:** Windows, macOS, or Linux.
- **Runtime Environment:** Node.js v18+.
- **Database:** MongoDB (Atlas or Local).
- **Browser:** Modern browsers (Chrome, Firefox, Edge, Safari).
- **Development Tools:** VS Code, Git.

### 1.5 Project Modules
1. **Authentication Module:** Handles user registration, login, and session management using JWT.
2. **Dashboard Module:** Displays the user's saved resumes and provides options to create new ones or edit existing ones.
3. **Resume Editor Module:** The core module with forms to input professional data.
4. **Template Engine:** Responsible for rendering the resume data into various visual styles.
5. **Image Processing:** Handles profile picture uploads and cropping.
6. **Preview & Export:** Generates the final view for the user.

---

## 2. Proposed System

### 2.1 Proposed System
The proposed system, Resumify, is a responsive web application that automates the resume-building process. It provides a structured interface where users fill in their details, and the system handles the formatting and design automatically. It uses a centralized database to ensure users can access their resumes from any device.

### 2.2 Feasibility Study
- **Technical Feasibility:** The MERN stack is highly scalable and well-supported. React provides a dynamic UI, while Node/Express handles the backend efficiently.
- **Economic Feasibility:** The project uses open-source technologies, making it cost-effective to develop and deploy.
- **Operational Feasibility:** The user-friendly interface ensures that even non-technical users can create a professional resume in minutes.

### 2.3 Objective of Proposed System
- To provide a fast and efficient way to build professional resumes.
- To eliminate the hassle of manual formatting.
- To offer various templates to suit different industries.
- To allow users to store and manage multiple resumes in one place.

### 2.4 Users of System
- **Job Seekers:** Individuals looking to create a professional resume for applications.
- **Students:** Fresh graduates needing a structured resume for internships or entry-level roles.
- **Professionals:** Experienced workers wanting to update their resumes with new accomplishments.

---

## 3. Analysis and Design

### 3.1 Entity Relationship Diagram
```mermaid
erDiagram
    USER ||--o{ RESUME : "creates"
    USER {
        string _id PK
        string name
        string email
        string password
        string image
    }
    RESUME {
        string _id PK
        string userId FK
        string title
        string template
        string accent_color
        string professional_summary
        list skills
    }
    RESUME ||--o{ EXPERIENCE : "contains"
    RESUME ||--o{ EDUCATION : "contains"
    RESUME ||--o{ PROJECT : "contains"
```

### 3.2 Class Diagram
```mermaid
classDiagram
    class User {
        +String id
        +String name
        +String email
        +String password
        +register()
        +login()
    }
    class Resume {
        +String id
        +String userId
        +String title
        +String template
        +Object personalInfo
        +List experience
        +List education
        +List skills
        +save()
        +update()
        +delete()
    }
    class TemplateEngine {
        +render(data)
        +changeColor(hex)
    }
    User "1" --> "*" Resume
```

### 3.3 Use Case Diagram
```mermaid
useCaseDiagram
    actor User
    package Resumify {
        usecase "Register/Login" as UC1
        usecase "Create Resume" as UC2
        usecase "Edit Details" as UC3
        usecase "Select Template" as UC4
        usecase "Preview Resume" as UC5
        usecase "Delete Resume" as UC6
    }
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
```

### 3.4 Activity Diagram
```mermaid
stateDiagram-v2
    [*] --> Login
    Login --> Dashboard
    Dashboard --> CreateResume : Click "New"
    Dashboard --> EditResume : Select Existing
    CreateResume --> Editor
    EditResume --> Editor
    Editor --> FillDetails
    FillDetails --> Preview
    Preview --> Save
    Save --> Dashboard
    Dashboard --> [*]
```

### 3.5 Dataflow Diagram (Level 0)
```mermaid
graph LR
    U[User] -- Input Data --> S[Resumify System]
    S -- Store Data --> DB[(MongoDB)]
    DB -- Fetch Data --> S
    S -- Generate PDF/Preview --> U
```

### 3.6 Sequence Diagram
```mermaid
sequenceDiagram
    participant U as User
    participant C as Client (React)
    participant S as Server (Node)
    participant DB as Database (MongoDB)

    U->>C: Input Resume Data
    C->>S: POST /api/resumes
    S->>DB: Save Resume Object
    DB-->>S: Success
    S-->>C: Resume Saved
    C-->>U: Show Preview
```

### 3.7 Deployment Diagram
```mermaid
graph TD
    Client[User Browser] -- HTTPS --> Vercel[Frontend Hosting: Vercel/Netlify]
    Vercel -- API Calls --> Render[Backend Hosting: Render/Railway]
    Render -- DB Connection --> Atlas[Database: MongoDB Atlas]
```

### 3.8 Module Hierarchy Diagram
```mermaid
graph TD
    App[Resumify App] --> Auth[Auth Module]
    App --> Dashboard[Dashboard Module]
    App --> Editor[Resume Editor]
    Editor --> Personal[Personal Info]
    Editor --> Experience[Work Experience]
    Editor --> Education[Education]
    Editor --> Projects[Projects]
    Editor --> Skills[Skills]
    App --> Export[Preview/Export Module]
```

### 3.9 Table Structure

#### User Table
| Field | Type | Description |
| :--- | :--- | :--- |
| _id | ObjectId | Primary Key |
| name | String | User's full name |
| email | String | Unique email address |
| password | String | Hashed password |
| image | String | Profile image URL |

#### Resume Table
| Field | Type | Description |
| :--- | :--- | :--- |
| _id | ObjectId | Primary Key |
| userId | ObjectId | Foreign Key (User) |
| title | String | Name of the resume |
| template | String | Template ID (Modern, Classic, etc.) |
| personal_info| Object | Nested object with name, email, phone, etc. |
| experience | Array | List of work experiences |
| education | Array | List of educational records |
| projects | Array | List of project details |
| skills | Array | List of skills |

### 3.10 Sample Input Output Screens
- **Login Screen:** Clean glassmorphic design for user authentication.
- **Dashboard:** Grid view showing all created resumes with "Create New" button.
- **Editor:** Split-screen layout with form on the left and live preview on the right.
- **Preview:** Full-screen high-fidelity view of the selected template.

---

## 4. Testing

### 4.1 Test Strategy
- **Unit Testing:** Testing individual components like `ImageCropper` or `Logo`.
- **Integration Testing:** Ensuring the frontend forms correctly communicate with the backend API.
- **User Acceptance Testing (UAT):** Verifying the system meets user expectations for resume generation.
- **Responsive Testing:** Checking the application on mobile, tablet, and desktop screens.

### 4.2 Test Case
| Test ID | Description | Input | Expected Result |
| :--- | :--- | :--- | :--- |
| TC-01 | User Login | Valid Credentials | Redirect to Dashboard |
| TC-02 | Create Resume | Resume Title | New Resume created in DB |
| TC-03 | Add Experience| Job Title, Company | Experience added to preview |
| TC-04 | Change Color | Accent Color Picker | UI theme updates in real-time |
| TC-05 | File Upload | JPG/PNG Image | Profile picture displays in editor |

---

## 5. Limitations of Proposed System
- **Single Page Export:** Currently optimized for one-page resumes.
- **Limited Templates:** Initially offers a set number of predefined templates.
- **Browser Dependency:** Requires a modern browser for optimal performance of the live preview engine.
- **Image Size:** Large images may slow down the upload process if not compressed.

---

## 6. Proposed Enhancement
- **AI Bullet Points:** Automatically generate professional descriptions for job roles using OpenAI/Gemini.
- **Multi-page Support:** Allow resumes to span multiple pages.
- **Social Import:** Import data directly from LinkedIn profiles.
- **Custom Fonts:** Allow users to choose from a wider range of typography.

---

## 7. Conclusion
Resumify successfully provides a robust and user-friendly platform for resume building. By leveraging the modern MERN stack, it ensures high performance, scalability, and a premium user experience. The system addresses the limitations of traditional resume creation methods and offers a more efficient, tech-forward alternative for today's professionals.
