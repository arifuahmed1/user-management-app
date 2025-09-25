// api-graphql/resolvers.js
const userService = require('../api-application-services/userService');

const resolvers = {
  Query: {
    getUser: async (_, { id }) => {
      // The resolver calls the application service to fetch a user.
      return await userService.getUserById(id);
    },
    getUsers: async () => {
      // The resolver calls the application service to fetch all users.
      return await userService.getAllUsers();
    },
  },
  Mutation: {
    createUser: async (_, { name, email, age }) => {
      // The resolver calls the application service to create a new user.
      return await userService.createUser({ name, email, age });
    },
    updateUser: async (_, { id, name, email, age }) => {
        // The resolver calls the application service to update a user.
      return await userService.updateUser(id, { name, email, age });
    },
    deleteUser: async (_, { id }) => {
        // The resolver calls the application service to delete a user.
      return await userService.deleteUser(id);
    },
  },
};

module.exports = resolvers;

