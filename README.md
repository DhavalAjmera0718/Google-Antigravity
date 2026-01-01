# User Management System - Full Stack Application

A modern full-stack application featuring a **Spring Boot REST API** backend and an **Angular** frontend with Material Design.

## 🚀 Features

- ✅ Complete CRUD operations for user management
- ✅ RESTful API with Spring Boot
- ✅ Angular with TypeScript and Material Design
- ✅ Reactive forms with validation
- ✅ Premium UI with glassmorphism and animations
- ✅ H2 in-memory database
- ✅ CORS configured for seamless integration

## 📁 Project Structure

```
Google Antigravity/
├── backend/                 # Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/demo/
│   │   │   │   ├── Application.java
│   │   │   │   ├── controller/
│   │   │   │   │   └── UserController.java
│   │   │   │   ├── model/
│   │   │   │   │   └── User.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── UserRepository.java
│   │   │   │   └── service/
│   │   │   │       └── UserService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   └── pom.xml
└── frontend/                # Angular Application
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── user-list/
    │   │   │   └── user-form/
    │   │   ├── models/
    │   │   │   └── user.model.ts
    │   │   ├── services/
    │   │   │   └── user.service.ts
    │   │   └── app.routes.ts
    │   └── styles.scss
    └── package.json
```

## 🛠️ Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **H2 Database**
- **Maven**

### Frontend
- **Angular 17**
- **TypeScript**
- **Angular Material**
- **RxJS**
- **SCSS**

## 📋 Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- Maven (or use included Maven wrapper)

## 🚀 Getting Started

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Run the Spring Boot application:
```bash
# Windows
mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:4200`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/{id}` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |

### Example API Request

**Create User:**
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Developer"
  }'
```

## 🎨 Features Showcase

### User List
- Material Design table
- Smooth animations
- Edit and delete actions
- Responsive layout

### User Form
- Reactive forms with validation
- Email format validation
- Role selection dropdown
- Create and edit modes

### Premium UI
- Glassmorphism effects
- Gradient backgrounds
- Smooth transitions
- Modern typography (Inter font)
- Dark mode design

## 🗄️ Database

The application uses H2 in-memory database. You can access the H2 console at:
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:userdb`
- Username: `sa`
- Password: (leave empty)

## 🔧 Development

### Backend Development
The backend uses Spring Boot DevTools for hot reload. Any changes to Java files will automatically restart the application.

### Frontend Development
Angular CLI provides hot module replacement. Changes to TypeScript, HTML, or SCSS files will automatically refresh the browser.

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created with ❤️ using Spring Boot and Angular
