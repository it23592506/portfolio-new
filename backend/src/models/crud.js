const pool = require('../config/db');

function buildUpdateClause(data, columns) {
  const keys = columns.filter((column) => Object.hasOwn(data, column));
  const values = [];

  const setClause = keys.map((key, index) => {
    values.push(data[key]);
    return `${key} = $${index + 1}`;
  });

  return { setClause, values };
}

async function list(table, orderBy = 'id DESC', where = '') {
  const result = await pool.query(`SELECT * FROM ${table} ${where} ORDER BY ${orderBy}`);
  return result.rows;
}

async function findById(table, id) {
  const result = await pool.query(`SELECT * FROM ${table} WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

async function create(table, data, columns) {
  const keys = columns.filter((column) => Object.hasOwn(data, column));
  const values = keys.map((key) => data[key]);
  const placeholders = values.map((_, index) => `$${index + 1}`);

  const result = await pool.query(
    `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`,
    values,
  );

  return result.rows[0];
}

async function update(table, id, data, columns) {
  const { setClause, values } = buildUpdateClause(data, columns);

  if (!setClause.length) {
    return findById(table, id);
  }

  values.push(id);
  const result = await pool.query(
    `UPDATE ${table} SET ${setClause.join(', ')} WHERE id = $${values.length} RETURNING *`,
    values,
  );

  return result.rows[0] || null;
}

async function remove(table, id) {
  const result = await pool.query(`DELETE FROM ${table} WHERE id = $1 RETURNING *`, [id]);
  return result.rows[0] || null;
}

module.exports = {
  list,
  findById,
  create,
  update,
  remove,
  pool,
};