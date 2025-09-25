// api-persistence/userRepository.js
const UserModel = require('../api-data-sources-mongoose-models/userModel');

const userRepository = {
  /**
   * Creates a new user in the database.
   * @param {object} userData - The data for the new user.
   * @returns {Promise<object>} The created user document from MongoDB.
   */
  async create(userData) {
    const user = new UserModel(userData);
    return await user.save();
  },

  /**
   * Finds a user by their ID.
   * @param {string} id - The ID of the user.
   * @returns {Promise<object|null>} The user document or null if not found.
   */
  async findById(id) {
    return await UserModel.findById(id);
  },

  /**
   * Finds all users.
   * @returns {Promise<object[]>} An array of user documents.
   */
  async findAll() {
    return await UserModel.find({});
  },

  /**
   * Updates a user by their ID.
   * @param {string} id - The ID of the user to update.
   * @param {object} updateData - The data to update for the user.
   * @returns {Promise<object|null>} The updated user document or null if not found.
   */
  async update(id, updateData) {
    // { new: true } returns the document after the update has been applied.
    return await UserModel.findByIdAndUpdate(id, updateData, { new: true });
  },

  /**
   * Deletes a user by their ID.
   * @param {string} id - The ID of the user to delete.
   * @returns {Promise<object|null>} The deleted user document or null if not found.
   */
  async delete(id) {
    return await UserModel.findByIdAndDelete(id);
  },
};

module.exports = userRepository;
