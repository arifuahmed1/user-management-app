// api-graphql/schema.js
const { gql } = require('graphql-tag');

// Though we use a JS file, the content is the GraphQL schema definition.
// We export it as a template literal.
module.exports = gql`
  # The User type defines the queryable fields for every user in our data source.
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  # The Query type lists all the available queries that clients can execute.
  type Query {
    # Fetches a single user by their ID.
    getUser(id: ID!): User
    # Fetches a list of all users.
    getUsers: [User]
  }

  # The Mutation type lists all the available mutations for creating, updating, and deleting data.
  type Mutation {
    # Creates a new user.
    createUser(name: String!, email: String!, age: Int): User
    # Updates an existing user's information.
    updateUser(id: ID!, name: String, email: String, age: Int): User
    # Deletes a user by their ID.
    deleteUser(id: ID!): User
  }
`;

