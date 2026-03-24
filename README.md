# School Management API

A REST API for managing a school system built with Spring Boot.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Spring Boot 3.2** | Backend Framework |
| **Spring Data JPA** | Database ORM |
| **PostgreSQL 15** | Database |
| **Lombok** | Reduce Boilerplate |
| **Docker** | Containerization |

## Project Structure

```
school-api/
├── src/main/java/com/school/
│   ├── SchoolApplication.java    # Entry point
│   ├── model/                    # JPA Entities
│   ├── repository/               # Database access
│   ├── service/                  # Business logic
│   ├── controller/               # REST endpoints
│   ├── dto/                      # Data Transfer Objects
│   ├── exception/                # Custom exceptions
│   └── config/                   # Configuration classes
│
├── src/main/resources/
│   └── application.yml           # Configuration
│
├── src/test/java/                # Tests
├── docker-compose.yml            # PostgreSQL setup
└── pom.xml                       # Dependencies
```

## Quick Start

### 1. Start PostgreSQL

```bash
docker-compose up -d
```

### 2. Run the Application

```bash
./mvnw spring-boot:run
```

Or in IntelliJ: Run `SchoolApplication.java`

### 3. Test the API

```bash
# Health check
curl http://localhost:8080/api/health

# Get all students
curl http://localhost:8080/api/students
```

## API Endpoints

### Students

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students/{id}` | Get student by ID |
| `POST` | `/api/students` | Create new student |
| `PUT` | `/api/students/{id}` | Update student |
| `DELETE` | `/api/students/{id}` | Delete student |
| `GET` | `/api/students/{id}/courses` | Get student's courses |

### Teachers

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/teachers` | Get all teachers |
| `GET` | `/api/teachers/{id}` | Get teacher by ID |
| `POST` | `/api/teachers` | Create new teacher |
| `PUT` | `/api/teachers/{id}` | Update teacher |
| `DELETE` | `/api/teachers/{id}` | Delete teacher |

### Courses

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/courses` | Get all courses |
| `GET` | `/api/courses/{id}` | Get course by ID |
| `POST` | `/api/courses` | Create new course |
| `PUT` | `/api/courses/{id}` | Update course |
| `DELETE` | `/api/courses/{id}` | Delete course |
| `POST` | `/api/courses/{id}/enroll` | Enroll student |
| `POST` | `/api/courses/{id}/assign-teacher` | Assign teacher |

## Database Access

### pgAdmin (GUI)

- URL: http://localhost:5050
- Email: `admin@school.com`
- Password: `admin`

### Direct Connection

```
Host: localhost
Port: 5432
Database: school_db
Username: school_user
Password: school_pass
```

## Learning Path

This project follows a step-by-step learning approach:

```
01-setup          ← You are here
02-first-endpoint
03-entities
04-repositories
05-services
06-crud-api
07-relationships
08-validation
09-error-handling
10-security
```

## Useful Commands

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f postgres

# Clean build
./mvnw clean install

# Run tests
./mvnw test

# Run with debug
./mvnw spring-boot:run -Dspring-boot.run.jvmArguments="-Xdebug"
```

## Next Steps

1. Create Entity classes (Student, Teacher, Course)
2. Create Repository interfaces
3. Create Service classes
4. Create REST Controllers
5. Test with Postman

---

Built with Spring Boot
