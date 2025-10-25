const sql = require('mssql');
const db = require('../config/db');

const Course = {
  async getAll() {
    try {
      const pool = await db.sql.connect();
      const result = await pool.request().query('SELECT * FROM Courses');
      return result.recordset;
    } catch (error) {
      console.error('Error fetching courses:', error);
      throw error;
    }
  }
};

module.exports = Course;
