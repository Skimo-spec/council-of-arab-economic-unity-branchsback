const sql = require('mssql');
const db = require('../config/db');
const bcrypt = require('bcrypt');

const User = {
  async create(userData) {
    try {
      const { name, email, password, role_id } = userData;

      // Hash the password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      const pool = await db.sql.connect();
      const result = await pool.request()
        .input('full_name', sql.NVarChar, name)
        .input('email', sql.NVarChar, email)
        .input('password', sql.NVarChar, hashedPassword)
        .input('role_id', sql.Int, role_id)
        .query(`
          INSERT INTO [Users] (full_name, email, password, role_id, created_at)
          VALUES (@full_name, @email, @password, @role_id, GETDATE())
        `);

      return { success: true, message: 'User created successfully' };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  async authenticate(email, password) {
    try {
      const pool = await db.sql.connect();
      const result = await pool.request()
        .input('email', sql.NVarChar, email)
        .query('SELECT * FROM [Users] WHERE email = @email');

      if (result.recordset.length === 0) {
        return { success: false, message: 'User not found' };
      }

      const user = result.recordset[0];

      // Compare password
      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return { success: false, message: 'Invalid password' };
      }

      // Return user data (exclude password)
      const userData = {
        id: user.id,
        name: user.full_name,
        email: user.email,
        role_id: user.role_id,
        created_at: user.created_at
      };

      return { success: true, user: userData };
    } catch (error) {
      console.error('Error authenticating user:', error);
      throw error;
    }
  },

  async getAll() {
    try {
      const pool = await db.sql.connect();
      const result = await pool.request().query(`
        SELECT user_id, full_name, email, role_id, created_at
        FROM [Users]
        ORDER BY created_at DESC
      `);

      // Map role_id to role_name
      const roleNames = {
        1: 'admin',
        2: 'instructor',
        3: 'student'
      };

      return result.recordset.map(user => ({
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: roleNames[user.role_id] || 'unknown',
        created_at: user.created_at
      }));
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  async update(userId, userData) {
    try {
      const { name, email, role } = userData;

      // Map role to role_id
      const roleMapping = {
        'student': 3,
        'instructor': 2,
        'admin': 1
      };

      const role_id = roleMapping[role];
      if (!role_id) {
        throw new Error('Invalid role');
      }

      const pool = await db.sql.connect();
      await pool.request()
        .input('userId', sql.Int, userId)
        .input('full_name', sql.NVarChar, name)
        .input('email', sql.NVarChar, email)
        .input('role_id', sql.Int, role_id)
        .query(`
          UPDATE [Users]
          SET full_name = @full_name, email = @email, role_id = @role_id
          WHERE user_id = @userId
        `);

      return { success: true, message: 'User updated successfully' };
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  async delete(userId) {
    try {
      const pool = await db.sql.connect();
      await pool.request()
        .input('userId', sql.Int, userId)
        .query('DELETE FROM [Users] WHERE id = @userId');

      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
};

module.exports = User;
