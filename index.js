// index.js
const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const typeDefs = require('./api-graphql/schema');
const resolvers = require('./api-graphql/resolvers');

const app = express();
const port = process.env.PORT || 4000;

// --- MongoDB Connection ---
require('dotenv').config();
if (!process.env.MONGO_URI) {
  console.error('❌ Error: MONGO_URI environment variable is required');
  console.log('💡 Please copy .env.example to .env and add your MongoDB connection string');
  process.exit(1);
}
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/user-management';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB'))
  .catch(err => console.error('Connection error', err));

// --- Apollo Server Setup ---
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

async function startServer() {
  await server.start();
  app.use(
    '/graphql',
    cors(),
    bodyParser.json(),
    expressMiddleware(server),
  );
}

startServer();

// --- Serve Static Files --- (Add this section)
app.use(express.static(path.join(__dirname, 'frontend')));

// Serve the main HTML page at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Keep the welcome message at a different route
app.get('/api', (req, res) => {
    res.send('Welcome to the GraphQL Layered API!');
});

app.listen(port, () => {
  console.log(`Frontend is available at http://localhost:${port}`);
  console.log(`GraphQL endpoint is http://localhost:${port}/graphql`);
});