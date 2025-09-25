// api-application-services/userService.js
const userRepository = require('../api-persistence/userRepository');
const User = require('../api-domain/User');

const userService = {
  /**
   * Creates a new user.
   * @param {object} userData - The data for the new user.
   * @returns {Promise<User>} The created user domain object.
   */
  async createUser(userData) {
    const user = await userRepository.create(userData);
    // Convert the database object to a domain object before returning.
    return new User(user.id, user.name, user.email, user.age);
  },

  /**
   * Gets a user by their ID.
   * @param {string} id - The ID of the user.
   * @returns {Promise<User|null>} The user domain object or null if not found.
   */
  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      return null;
    }
    return new User(user.id, user.name, user.email, user.age);
  },

  /**
   * Gets all users.
   * @returns {Promise<User[]>} An array of user domain objects.
   */
  async getAllUsers() {
    const users = await userRepository.findAll();
    // Convert each database object to a domain object.
    return users.map(user => new User(user.id, user.name, user.email, user.age));
  },

  /**
   * Updates a user.
   * @param {string} id - The ID of the user to update.
   * @param {object} updateData - The data to update.
   * @returns {Promise<User|null>} The updated user domain object or null if not found.
   */
  async updateUser(id, updateData) {
    const user = await userRepository.update(id, updateData);
    if (!user) {
        return null;
    }
    return new User(user.id, user.name, user.email, user.age);
  },

  /**
   * Deletes a user.
   * @param {string} id - The ID of the user to delete.
   * @returns {Promise<User|null>} The deleted user domain object or null if not found.
   */
  async deleteUser(id) {
    const user = await userRepository.delete(id);
    if (!user) {
        return null;
    }
    return new User(user.id, user.name, user.email, user.age);
  }
};

module.exports = userService;

