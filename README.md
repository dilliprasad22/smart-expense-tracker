# Smart Expense Tracker

A full-stack personal finance application built with **Java Spring Boot** (layered backend) and **React** (Vite-powered single-page application). The project utilizes an in-memory H2 database by default (with optional MySQL integration), implements input validations, global exception handlers, custom SVG dashboard analytics, and includes a full Postman Collection.

This project is structured specifically to showcase clean coding standards, REST API best practices, and frontend-backend systems integration for technical developer interviews.

---

## 🚀 Key Features

* **Full CRUD Operations**: Create, read, update, and delete expenses.
* **Input Validation**: Strict request validation on Title, Amount, Category, and Date.
* **Global Exception Handling**: Centralized exception advice mapped to proper HTTP status codes (`400`, `404`, `500`).
* **Filtering & Queries**: Query search by category or date ranges.
* **Analytics Dashboard**: Aggregated charts (Total outflow, category donut breakdown, monthly trends) rendered using pure SVG vectors.
* **Postman Integration**: Exported API collection with request templates and mock responses.
* **Interview Guide**: Included an [Interview Preparation Guide](file:///d:/Smart%20expensive%20tracker/interview_preparation_guide.md) mapping code concepts to standard interview questions.

---

## 🛠️ Technology Stack

* **Backend**: Java 17, Spring Boot 3.2.5, Spring Data JPA, H2/MySQL, Lombok, Jakarta Validation.
* **Frontend**: React (Vite), JavaScript, Vanilla CSS (Premium glassmorphism, responsive grid).

---

## 📂 Project Directory Structure

```
Smart expensive tracker/
├── src/main/java/com/expensetracker/
│   ├── controller/          # REST Endpoint Controllers (CORS enabled)
│   ├── dto/                 # Input/Output Request schemas (Validations)
│   ├── entity/              # Database models (JPA mapping)
│   ├── repository/          # Spring Data JPA Interfaces
│   ├── service/             # Business logical declarations
│   │   └── impl/            # Business logic implementations
│   └── exception/           # Custom exceptions & global handler advice
├── src/main/resources/
│   └── application.properties # Server port (8081) and DB configurations
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components (Header, Table, Cards, Charts)
│   │   ├── App.jsx          # React state controller and HTTP coordinator
│   │   ├── index.css        # CSS variable tokens and design system styles
│   │   └── main.jsx         # Client mount entry point
│   ├── index.html           # Document shell
│   └── package.json         # Client build scripts and scripts
├── db_script.sql            # Table initialization DDL script
├── Expense_Tracker_Postman_Collection.json # Importable Postman Collection
├── interview_preparation_guide.md          # Technical interview preparation guide
└── pom.xml                  # Maven dependency configurations
```

---

## ⚙️ Quick Start Instructions

### Prerequisites
* **Java Development Kit (JDK)**: Version 17 or later.
* **Node.js**: Version 18 or later.

---

### Step 1: Launch the Backend (Port `8081`)

1. Open a terminal in the root project folder:
   ```powershell
   # On Windows PowerShell:
   .\mvnw spring-boot:run
   
   # On macOS/Linux:
   ./mvnw spring-boot:run
   ```
2. The server will launch at `http://localhost:8081`.
3. The H2 Console is available for debugging at `http://localhost:8081/h2-console` (Username: `sa`, Password: empty, URL: `jdbc:h2:mem:expense_tracker_db`).

---

### Step 2: Launch the Frontend Client (Port `5173`)

1. Open a new terminal window in the `frontend` folder:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:5173`.

---

## 📡 REST API Specifications

All endpoints are prefixed with `/api`.

| Method | Endpoint | Description | Expected Payload / Params | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/expenses` | Add a new expense | JSON Body (title, amount, category, date) | `201 Created` |
| **GET** | `/api/expenses` | Retrieve all expenses | None | `200 OK` |
| **GET** | `/api/expenses/{id}` | Retrieve expense by ID | Path variable `id` | `200 OK` |
| **PUT** | `/api/expenses/{id}` | Update expense by ID | Path variable `id` + JSON Body | `200 OK` |
| **DELETE** | `/api/expenses/{id}` | Remove expense by ID | Path variable `id` | `204 No Content` |
| **GET** | `/api/expenses/category/{cat}`| Get expenses by category | Path variable `cat` | `200 OK` |
| **GET** | `/api/expenses/date-range` | Get expenses in range | Query params: `startDate`, `endDate` | `200 OK` |
| **GET** | `/api/expenses/summary` | Get total money spent | None | `200 OK` |
| **GET** | `/api/expenses/summary/category`| Get category breakdown totals| None | `200 OK` |
| **GET** | `/api/expenses/summary/monthly`| Get monthly trend totals | None | `200 OK` |

---

## 🎨 Visual Assets & Design Details

The UI is built with custom CSS design tokens providing:
1. **Glassmorphism Theme**: Translucent cards styling with border accents on hover.
2. **Responsive CSS Grids**: The grid structure layout reflows dynamically between desktop screens and mobile displays.
3. **Micro-Animations**: Clean fade-in transitions.
4. **SVG Visualizations**: Rendered charts using pure vector graphics dynamically mapping category percentages.
