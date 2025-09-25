# GraphQL Layered API with Node.js, Express, and MongoDB

This project demonstrates a layered architecture for a GraphQL API using Node.js. It includes a complete backend with CRUD (Create, Read, Update, Delete) operations for a `User` entity.

## Project Structure

* `index.js`: The main entry point for the server.
* `api-graphql/`: Contains the GraphQL schema and resolvers.
* `api-application-services/`: Contains the business logic (use cases).
* `api-domain/`: Contains the in-memory domain objects (e.g., `User` class).
* `api-persistence/`: Handles the communication between services and the database.
* `api-data-sources-mongoose-models/`: Defines the Mongoose models for MongoDB.
* `package.json`: Defines project metadata and dependencies.

## Getting Started

### 1. Prerequisites

* [Node.js](https://nodejs.org/) (v14 or later)
* [MongoDB](https://www.mongodb.com/try/download/community) installed and running on your local machine.

### 2. Installation

Clone the repository or set up the files in your local project directory. Then, install the required npm packages by running the following command in your terminal:

```bash
npm install
```

### 3. Configure MongoDB

Before starting the server, you need to ensure your MongoDB connection string is correct. Open `index.js` and locate the following line:

```javascript
const MONGO_URI = 'mongodb://localhost:27017/graphql-users-db';
```
Modify this string if your MongoDB instance is running on a different host or port.

### 4. Running the Server

Start the application by running the following command in your terminal:

```bash
npm start
```
The GraphQL Playground will be available at http://localhost:4000/graphql.

### 5. Using the API

You can perform all CRUD operations in the GraphQL Playground. Here are a couple of examples to get started.

#### Create a User

```bash
mutation {
  createUser(name: "Jane Doe", email: "jane.doe@example.com", age: 28) {
    id
    name
  }
}
```

#### Get All Users

```bash
query {
  getUsers {
    id
    name
    email
    age
  }
}
```

## Environment Setup

1. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```

2. **Update the `.env` file** with your actual MongoDB connection string:
   ```
   MONGO_URI=your_actual_mongodb_connection_string_here
   PORT=4000
   ```

3. **Never commit the `.env` file** - it's already in `.gitignore`
