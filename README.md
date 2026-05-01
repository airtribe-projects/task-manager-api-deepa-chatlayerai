# Task Manager API

A simple REST API for managing tasks, built with Node.js and Express.js. This project allows you to create, read, update, and delete tasks with authentication.

## Features

- **CRUD Operations**: Create, read, update, and delete tasks.
- **Authentication**: API key-based authentication for secure access.
- **Data Persistence**: Tasks are stored in a JSON file (task.json).
- **Validation**: Input validation for task data.
- **Testing**: Comprehensive test suite using Tap and Supertest.

## Prerequisites

- Node.js version 18 or higher
- npm (comes with Node.js)

## Installation

1. Clone the repository or navigate to the project directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Create a .env file in the root directory with the following variables:
   ```
   SERVER_PORT=3000
   SERVER_AUTHENTICATION_KEY=my_secret_key_123
   ```

## Usage

### Running the Server

Start the server:
```
npm start
```
Or directly with Node.js:
```
node app.js
```

The server will run on `http://localhost:3000`.

### API Endpoints

All endpoints require an `Authorization` header with the value from `SERVER_AUTHENTICATION_KEY`.

#### Get All Tasks
- **GET** `/api/v1/tasks`
- Returns a list of all tasks.

#### Get Task by ID
- **GET** `/api/v1/tasks/:id`
- Returns a specific task by ID.

#### Create Task
- **POST** `/api/v1/tasks`
- Body: `{ "title": "string", "description": "string", "completed": boolean }`
- Creates a new task.

#### Update Task
- **PUT** `/api/v1/tasks/:id`
- Body: `{ "title": "string", "description": "string", "completed": boolean }`
- Updates an existing task.

#### Delete Task
- **DELETE** `/api/v1/tasks/:id`
- Deletes a task by ID.

### Example Requests

Using curl:

```bash
# Get all tasks
curl -H "Authorization: my_secret_key_123" http://localhost:3000/api/v1/tasks

# Create a task
curl -X POST -H "Authorization: my_secret_key_123" -H "Content-Type: application/json" -d '{"title":"New Task","description":"Description","completed":false}' http://localhost:3000/api/v1/tasks
```

## Testing

Run the test suite:
```
npm test
```

This will execute all tests in the test directory using Tap.

## Project Structure

```
task-manager-api-deepa-chatlayerai/
├── app.js                 # Main application file
├── Routes/
│   └── TaskManagerRoutes.js # API routes
├── Controllers/
│   └── TaskManagerController.js # Business logic
├── Middleware/
│   └── RequestAuthentication.js # Authentication middleware
├── test/
│   └── server.test.js     # Test suite
├── task.json              # Data storage
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables
└── README.md              # This file
```

## Dependencies

- **express**: Web framework for Node.js
- **dotenv**: Environment variable management
- **tap**: Testing framework (dev dependency)
- **supertest**: HTTP endpoint testing (dev dependency)

## License

ISC

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run tests: `npm test`
5. Submit a pull request.You've used 78% of your session rate limit. Your session rate limit will reset on May 2 at 3:45 AM. [Learn More](https://aka.ms/github-copilot-rate-limit-error)
