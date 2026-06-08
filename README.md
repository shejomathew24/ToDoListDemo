# 📝 ToDoList Demo

> A clean, full-stack Todo application with a Spring Boot REST API and Angular Material UI.

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-brightgreen?style=flat-square&logo=springboot)
![Angular](https://img.shields.io/badge/Angular-15-red?style=flat-square&logo=angular)
![Angular Material](https://img.shields.io/badge/Angular%20Material-15-purple?style=flat-square&logo=angular)
![Maven](https://img.shields.io/badge/Maven-3.9-blue?style=flat-square&logo=apachemaven)

---

## ✨ Features

- Create, read, update, and delete todos
- RESTful API with Spring Boot
- Responsive UI with Angular Material components
- In-memory data store — no database setup required

---

## 🗂 Project Structure

```
ToDoListDemo/
├── 📁 src/com/example/todo/
│   ├── Main.java              # Application entry point
│   ├── TodoController.java    # REST controller
│   ├── TodoService.java       # Business logic
│   ├── TodoDAO.java           # Data access layer
│   └── TodoModel.java         # Todo model
├── 📁 frontend/               # Angular app
│   └── src/
├── pom.xml
└── README.md
```

---

## 🔌 API Reference

Base URL: `http://localhost:8080`

| Method   | Endpoint            | Description        |
|----------|---------------------|--------------------|
| `GET`    | `/api/todos`        | Fetch all todos    |
| `GET`    | `/api/todos/{id}`   | Fetch todo by ID   |
| `POST`   | `/api/todos`        | Create a new todo  |
| `PUT`    | `/api/todos/{id}`   | Update a todo      |
| `DELETE` | `/api/todos/{id}`   | Delete a todo      |

---

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Node.js 16+ & npm
- Angular CLI (`npm install -g @angular/cli`)

### 1. Run the Backend

```bash
./mvnw spring-boot:run
```

> API available at **http://localhost:8080**

### 2. Run the Frontend

```bash
cd frontend
npm install
ng serve
```

> App available at **http://localhost:4200**

---

## 🛠 Built With

| Layer     | Technology              |
|-----------|-------------------------|
| Backend   | Java 17 + Spring Boot 3 |
| Frontend  | Angular 15              |
| UI        | Angular Material        |
| Build     | Maven                   |

---

<p align="center">Made with ❤️ using Spring Boot & Angular</p>

<img width="2856" height="1012" alt="image" src="https://github.com/user-attachments/assets/46d5590c-045c-43d5-a557-ab8e96ba7c14" />
