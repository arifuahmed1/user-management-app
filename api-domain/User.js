// api-domain/User.js

/**
 * Represents a User in the application domain.
 * This class acts as an in-memory representation of a user entity.
 */
class User {
  /**
   * @param {string} id - The unique identifier for the user.
   * @param {string} name - The name of the user.
   * @param {string} email - The email of the user.
   * @param {number} age - The age of the user.
   */
  constructor(id, name, email, age) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
  }

  /**
   * Returns a string representation of the user.
   * @returns {string} User information as a string.
   */
  toString() {
    return `User(${this.id}): ${this.name} <${this.email}>, age ${this.age}`;
  }

  /**
   * Validates if the user has valid data.
   * @returns {boolean} True if user data is valid.
   */
  isValid() {
    return this.id && this.name && this.email && this.age >= 0;
  }
}

module.exports = User;

