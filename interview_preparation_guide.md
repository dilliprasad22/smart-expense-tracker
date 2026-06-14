# Junior/Fresher Developer Interview Preparation Guide

This guide is designed to help you explain the architecture and design of the **Smart Expense Tracker** during technical interviews. It covers the backend (Spring Boot), frontend (React), integration (CORS/HTTP), and database logic.

---

## 1. Architectural Architecture & Design Patterns

### Layered Architecture (MVC / Tiered Pattern)
The backend is structured into distinct functional layers. This separation of concerns improves maintainability and scalability:
1. **Controller Layer (Presentation)**: Exposes REST APIs and validates incoming user request payloads using JSR-383 validations.
2. **DTO Layer (Data Transfer Object)**: Decouples database models from the external API contracts. It ensures that internal database schemas are not exposed directly to the clients.
3. **Service Layer (Business Logic)**: Houses calculations, aggregations, conversions, exception throwing, and business rules.
4. **Repository Layer (Data Access)**: Handles database persistence using Spring Data JPA, mapping SQL operations to Java methods.
5. **Entity Layer (Domain Model)**: Declares JPA mappings to the relational database tables.

```
[React App] ---> [Controller] ---> [Service] ---> [Repository] ---> [Database]
                    (DTOs)                          (Entities)
```

### Key Technical Interview Q&A

**Q: Why use DTOs instead of passing JPA Entities directly to the Controller?**
* **Data Security & Encapsulation**: Relational databases often store private details (e.g. passwords, audit fields, relationships) that should not be sent over network requests. DTOs control exactly what is serialized.
* **Separation of Concerns**: Database models (Entities) change based on normalization/indexing rules. API interfaces (DTOs) change based on consumer needs. Decoupling them prevents changes in the DB from breaking the client contract.
* **Validation Isolation**: Validation constraints (like `@NotBlank` or `@Positive`) are business validation rules that fit best on DTO request wrappers.

---

## 2. Java Spring Boot Deep Dive

### Annotations Used
* **`@RestController`**: Combines `@Controller` and `@ResponseBody`. Tells Spring that this class handles HTTP REST requests and returns responses mapped directly into JSON payloads.
* **`@RequiredArgsConstructor`**: Lombok annotation that generates a constructor for all `final` fields, enabling **Constructor-Based Dependency Injection** (recommended over `@Autowired` field injection because it permits clean unit-testing without Spring context reflection).
* **`@Valid`**: Placed on `@RequestBody` parameters in Controller endpoints. Instructs Spring to validate the incoming request body using constraints defined on the target DTO class.
* **`@RestControllerAdvice`**: Declares a global exception handler. It intercept exceptions thrown by any controller method and converts them into structured JSON error payloads with proper HTTP statuses.
* **`@ExceptionHandler`**: Pinpoints the specific exception type caught by a method in the advice class (e.g., `ResourceNotFoundException`).

**Q: What is Constructor Injection and why is it preferred over Field Injection (`@Autowired`)?**
* Constructor injection ensures that required dependencies are provided at object instantiation time. It makes dependencies explicit, enforces immutability (since fields can be marked `final`), and allows easy unit testing by simply passing mock instances into the constructor without needing reflection tools.

---

## 3. Database & Spring Data JPA

### H2 vs. MySQL
* **H2 Database**: An in-memory, fast, lightweight SQL database. The data is volatile and is erased when the application stops. Perfect for rapid prototyping, unit tests, and instant deployment.
* **MySQL**: A persistent, production-grade Relational Database Management System (RDBMS). Data is saved permanently on disk.

### JPA & Hibernate
* **JPA (Java Persistence API)**: A specification (rules and interfaces) for Object-Relational Mapping (ORM) in Java.
* **Hibernate**: The concrete implementation of the JPA specification. It translates JPA entity operations into raw SQL scripts.
* **`ddl-auto=update`**: Instructs Hibernate to inspect the Entity models at startup and dynamically adjust the database schema columns to match the code without destroying existing tables.

---

## 4. REST APIs & CORS

### HTTP Methods & Status Codes
* **`POST /api/expenses`**: Creates a new resource. Returns `201 Created`.
* **`GET /api/expenses/{id}`**: Retrieves a resource. Returns `200 OK` (or `404 Not Found` if missing).
* **`PUT /api/expenses/{id}`**: Updates a resource. Returns `200 OK`.
* **`DELETE /api/expenses/{id}`**: Removes a resource. Returns `204 No Content`.

### CORS (Cross-Origin Resource Sharing)
* **What is it?** A browser-enforced security mechanism. It blocks client-side scripts running on origin `A` (e.g. `localhost:5173`) from reading responses from origin `B` (e.g. `localhost:8081`) unless origin `B` explicitly sends headers authorizing access.
* **How we solved it**: We added `@CrossOrigin(origins = "*")` at the backend controller level. In production, `*` should be replaced with the exact domain of the client app.

---

## 5. React Frontend Architecture

### Concepts
* **Component-Based UI**: UI is split into isolated reusable units (Header, Cards, Analytics, Table, Form).
* **State Lifting**: The main data source and filter states are maintained in [App.jsx](file:///d:/Smart%20expensive%20tracker/frontend/src/App.jsx). Child components receive state and event handlers as `props`.
* **Native Fetch API**: Used standard JavaScript `fetch()` inside `useEffect` and callbacks. Avoids bloating the application bundle with third-party request libraries like Axios.
* **Custom SVG Charts**: Category breakdown and monthly trends are computed dynamically and rendered using raw SVG paths and shapes. This showcases deep knowledge of SVG vector mechanics, coordinates, and CSS layout engines without relying on large charting libraries.
