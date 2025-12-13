🔗 Link-Lytics – URL Shortening & Analytics Platform
----------------------------------------------------

Link-Lytics is a **full stack URL shortening and analytics application** that allows users to generate short links, track click analytics, and manage URLs through a secure REST API with API documentation and automated testing.

🚀 Features
-----------

*   URL shortening with unique short codes
    
*   Redirect handling with click tracking
    
*   User authentication and authorization (JWT-based)
    
*   Analytics for total clicks and URL usage
    
*   Secure REST APIs with Swagger documentation
    
*   API validation and automated test cases
    

🛠 Tech Stack
-------------

### Backend

*   Java
    
*   Spring Boot
    
*   Spring Security (JWT Authentication)
    
*   Hibernate / JPA
    

### Database

*   MySQL / PostgreSQL
    

### Frontend (if applicable)

*   React.js
    
*   HTML5, CSS3, JavaScript
    

### Tools & Testing

*   Maven
    
*   Git
    
*   Postman
    
*   Swagger (OpenAPI)
    
*   JUnit (Test Cases)
    

⚠️ Do **not** add Docker here unless your repo actually contains Docker files and you can explain them.

📌 API Documentation
--------------------

*   Integrated **Swagger UI** for interactive API documentation
    
*   All endpoints documented with request/response schemas
    
*   Simplifies testing and onboarding for backend APIs
    

Access Swagger UI after running the backend:

Plain    http://localhost:8080/swagger-ui/index.html   `

🧪 Testing
----------

*   Implemented **unit and integration test cases** for core services
    
*   Validated API endpoints using **Postman collections**
    
*   Ensured authentication, validation, and error handling scenarios
    

▶️ How to Run Locally
---------------------

### Prerequisites

*   Java 17+
    
*   Maven
    
*   MySQL / PostgreSQL
    

### Steps

Plain    git clone https://github.com/Varunnn2103/Link-Lytics.git  cd Link-Lytics  mvn clean install  mvn spring-boot:run   `

📈 Use Case
-----------

This project demonstrates:

*   Backend API design using Spring Boot
    
*   Secure authentication using JWT
    
*   Database integration with ORM
    
*   API documentation and testing practices
    
*   Real-world URL analytics handling
    

📄 License
----------

This project is for learning and demonstration purposes.
