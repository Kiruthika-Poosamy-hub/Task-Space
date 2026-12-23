# Task Space – ToDo Application

Task Space is a Flutter-based ToDo application that helps users organize daily activities, manage tasks, and track their completion progress. It uses a Node.js and Express backend with MongoDB for persistent data storage.

## Features

- **Create Tasks:** Add new tasks with a title.
- **View Tasks:** Display all saved tasks.
- **Update Tasks:** Edit existing task titles.
- **Complete Tasks:** Mark individual tasks as completed or pending.
- **Complete All:** Mark all tasks as completed.
- **Delete Tasks:** Delete individual tasks with confirmation.
- **Delete All:** Remove all tasks with confirmation.
- **Progress Tracking:** View completed tasks and overall completion progress.
- **Data Persistence:** Store tasks in MongoDB through REST API integration.

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | Flutter, Dart |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | Dio |
| Backend Language | TypeScript |
| API Architecture | REST API |

## Project Structure

```text
ToDo_app/
│
├── backend/
│   ├── src/
│   │   ├── database.ts
│   │   ├── server.ts
│   │   ├── todo_routes.ts
│   │   └── models/
│   │       └── todo_model.ts
│   │
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── frontend/
│   ├── assets/
│   │   └── images/
│   │       └── task_space_logo.png
│   │
│   ├── lib/
│   │   ├── models/
│   │   │   └── todo_model.dart
│   │   ├── screens/
│   │   │   ├── todo_list_screen.dart
│   │   │   ├── create_todo_screen.dart
│   │   │   └── update_todo_screen.dart
│   │   ├── services/
│   │   │   └── todo_api_service.dart
│   │   ├── widgets/
│   │   │   └── todo_card.dart
│   │   └── main.dart
│   │
│   ├── test/
│   └── pubspec.yaml
│
└── README.md
```

## Prerequisites

Install the following before running the application:

- Flutter SDK
- Dart SDK
- Node.js and npm
- MongoDB
- Android Studio or another Flutter-supported development environment

## Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure the MongoDB connection using the `MONGO_URI` environment variable.

Example for a locally running MongoDB instance:

```bash
export MONGO_URI=mongodb://127.0.0.1:27017/todo_database
```

4. Start the backend in development mode:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

To build the TypeScript backend:

```bash
npm run build
```

To start the compiled backend:

```bash
npm start
```

## Frontend Setup

1. Open another terminal.

2. Navigate to the frontend directory:

```bash
cd frontend
```

3. Install Flutter dependencies:

```bash
flutter pub get
```

4. Run the application:

```bash
flutter run
```

**Android Emulator Configuration**

The frontend currently uses:

```text
http://10.0.2.2:5000
```

This address allows the Android emulator to communicate with a backend running on the development computer.

For a physical Android device, update the API base URL in `lib/services/todo_api_service.dart` to use the development computer's reachable local network IP address.

## REST API Endpoints

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/todos` | Create a task |
| GET | `/todos` | Retrieve all tasks |
| GET | `/todos/:id` | Retrieve a task by ID |
| PATCH | `/todos/:id` | Update a task |
| DELETE | `/todos/:id` | Delete a task |

### Create Task Example

**POST** `/todos`

Request body:

```json
{
  "title": "Complete project documentation",
  "completed": false
}
```

### Update Task Example

**PATCH** `/todos/:id`

Request body:

```json
{
  "completed": true
}
```

## Database

Task Space uses MongoDB to store task information.

Each task contains:

- `_id` – Unique task identifier.
- `title` – Task title.
- `completed` – Task completion status.
- `createdAt` – Creation timestamp.
- `updatedAt` – Last update timestamp.

## Application Workflow

1. The Flutter application requests task data from the backend.
2. Express handles incoming API requests.
3. Mongoose communicates with MongoDB.
4. The backend returns task data as JSON.
5. Flutter displays the tasks and updates the interface after successful operations.

## Author

**Developed as a Flutter and Node.js full-stack project.**

## Docker Setup



The backend can also run using Docker.



### Prerequisites



- Docker Engine

- Docker Compose

- MongoDB container named `kiruthika_todo_db`

- External Docker network named `kiruthika_todo_backend_default`



### Start the Backend



Ensure MongoDB and the required external network are already running.



From the project root, run:



```bash

cd backend

docker compose up -d --build

```



Check running containers:



```bash

docker ps

```



Backend API: `http://localhost:5000`



To stop the backend:



```bash

cd backend

docker compose down

```



Note: Docker Compose does not create or start MongoDB automatically.

## Application Screenshots

### 1. Splash Screen
![Splash Screen](frontend/assets/screenshots/1_splash_screen.jpeg)

### 2. Home Screen
![Home Screen](frontend/assets/screenshots/2_home_screen.jpeg)

### 3. Create Task
![Create Task](frontend/assets/screenshots/3_create_screen.jpeg)

### 4. Task List
![Task List](frontend/assets/screenshots/4_task_list_screen.jpeg)

### 5. Update Task
![Update Task](frontend/assets/screenshots/5_update_screen.jpeg)

### 6. Delete Task
![Delete Task](frontend/assets/screenshots/6_delete_screen.jpeg)
