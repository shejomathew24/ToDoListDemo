# ToDoList Demo

A full-stack Todo CRUD application built with **Spring Boot** (backend) and **Angular** (frontend).

## Tech Stack

- **Backend:** Java 17, Spring Boot 3.2, Maven
- **Frontend:** Angular 15, Angular Material

## Project Structure

```
├── src/                        # Spring Boot backend
│   └── com/example/todo/
│       ├── Main.java
│       ├── TodoController.java
│       ├── TodoService.java
│       ├── TodoDAO.java
│       └── TodoModel.java
├── frontend/                   # Angular frontend
│   └── src/
├── pom.xml
```

## API Endpoints

| Method | Endpoint          | Description       |
|--------|-------------------|-------------------|
| GET    | /api/todos        | Get all todos     |
| GET    | /api/todos/{id}   | Get todo by ID    |
| POST   | /api/todos        | Create a todo     |
| PUT    | /api/todos/{id}   | Update a todo     |
| DELETE | /api/todos/{id}   | Delete a todo     |

## Getting Started

### Backend

```bash
./mvnw spring-boot:run
```

The API will start on `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
ng serve
```

The app will be available at `http://localhost:4200`.
