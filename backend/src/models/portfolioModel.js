const fs = require('node:fs');
const path = require('node:path');
const { pool, create, update, remove, findById, list } = require('./crud');

async function getAdminByEmail(email) {
  const result = await pool.query('SELECT * FROM admins WHERE email = $1 LIMIT 1', [email]);
  return result.rows[0] || null;
}

async function getAdminById(id) {
  const result = await pool.query('SELECT id, email, created_at FROM admins WHERE id = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
}

async function getProfile() {
  const result = await pool.query('SELECT * FROM profile ORDER BY id DESC LIMIT 1');
  return result.rows[0] || null;
}

async function upsertProfile(data) {
  const current = await getProfile();

  if (!current) {
    const inserted = await create('profile', data, ['full_name', 'title', 'bio', 'photo_url', 'location', 'email', 'phone', 'resume_url']);
    return inserted;
  }

  const updated = await pool.query(
    `UPDATE profile
     SET full_name = $1,
         title = $2,
         bio = $3,
         photo_url = $4,
         location = $5,
         email = $6,
         phone = $7,
         resume_url = $8,
         updated_at = NOW()
     WHERE id = $9
     RETURNING *`,
    [
      data.full_name,
      data.title,
      data.bio,
      data.photo_url || null,
      data.location || null,
      data.email,
      data.phone || null,
      data.resume_url || null,
      current.id,
    ],
  );

  return updated.rows[0] || null;
}

async function updateProfilePhoto(photoUrl) {
  const current = await getProfile();

  if (!current) {
    return null;
  }

  const result = await pool.query('UPDATE profile SET photo_url = $1, updated_at = NOW() WHERE id = $2 RETURNING *', [photoUrl, current.id]);
  return result.rows[0] || null;
}

async function listProjects() {
  return list('projects', 'featured DESC, order_index ASC, created_at DESC');
}

async function getProjectById(id) {
  return findById('projects', id);
}

async function createProject(data) {
  return create('projects', data, ['title', 'description', 'long_description', 'image_url', 'tech_stack', 'github_url', 'live_url', 'featured', 'view_count', 'order_index']);
}

async function updateProject(id, data) {
  return update('projects', id, data, ['title', 'description', 'long_description', 'image_url', 'tech_stack', 'github_url', 'live_url', 'featured', 'view_count', 'order_index']);
}

async function deleteProject(id) {
  return remove('projects', id);
}

async function updateProjectImage(id, imageUrl) {
  return updateProject(id, { image_url: imageUrl });
}

async function incrementProjectViews(id) {
  const result = await pool.query('UPDATE projects SET view_count = view_count + 1 WHERE id = $1 RETURNING *', [id]);
  return result.rows[0] || null;
}

async function reorderProjects(items) {
  if (!items.length) {
    return [];
  }

  const ids = items.map((item) => Number(item.id));
  const orderIndexes = items.map((item) => Number(item.order_index));
  await pool.query(
    'UPDATE projects AS p SET order_index = v.order_index FROM (SELECT UNNEST($1::bigint[]) AS id, UNNEST($2::int[]) AS order_index) AS v WHERE p.id = v.id',
    [ids, orderIndexes],
  );

  return listProjects();
}

async function listSkills() {
  return list('skills', 'category ASC, order_index ASC, name ASC');
}

async function createSkill(data) {
  return create('skills', data, ['name', 'category', 'icon', 'proficiency', 'order_index']);
}

async function updateSkill(id, data) {
  return update('skills', id, data, ['name', 'category', 'icon', 'proficiency', 'order_index']);
}

async function deleteSkill(id) {
  return remove('skills', id);
}

async function reorderSkills(items) {
  if (!items.length) {
    return [];
  }

  const ids = items.map((item) => Number(item.id));
  const orderIndexes = items.map((item) => Number(item.order_index));
  await pool.query(
    'UPDATE skills AS s SET order_index = v.order_index FROM (SELECT UNNEST($1::bigint[]) AS id, UNNEST($2::int[]) AS order_index) AS v WHERE s.id = v.id',
    [ids, orderIndexes],
  );

  return listSkills();
}

async function listExperience() {
  return list('experience', 'current DESC, order_index ASC, start_date DESC');
}

async function createExperience(data) {
  return create('experience', data, ['role', 'company', 'company_url', 'start_date', 'end_date', 'current', 'description', 'type', 'order_index']);
}

async function updateExperience(id, data) {
  return update('experience', id, data, ['role', 'company', 'company_url', 'start_date', 'end_date', 'current', 'description', 'type', 'order_index']);
}

async function deleteExperience(id) {
  return remove('experience', id);
}

async function reorderExperience(items) {
  if (!items.length) {
    return [];
  }

  const ids = items.map((item) => Number(item.id));
  const orderIndexes = items.map((item) => Number(item.order_index));
  await pool.query(
    'UPDATE experience AS e SET order_index = v.order_index FROM (SELECT UNNEST($1::bigint[]) AS id, UNNEST($2::int[]) AS order_index) AS v WHERE e.id = v.id',
    [ids, orderIndexes],
  );

  return listExperience();
}

async function listTestimonials() {
  const result = await pool.query('SELECT * FROM testimonials ORDER BY visible DESC, order_index ASC, id DESC');
  return result.rows;
}

async function createTestimonial(data) {
  return create('testimonials', data, ['name', 'role', 'company', 'avatar_url', 'quote', 'visible', 'order_index']);
}

async function updateTestimonial(id, data) {
  return update('testimonials', id, data, ['name', 'role', 'company', 'avatar_url', 'quote', 'visible', 'order_index']);
}

async function deleteTestimonial(id) {
  return remove('testimonials', id);
}

async function createContactMessage(data) {
  return create('contact_messages', data, ['name', 'email', 'subject', 'message', 'read']);
}

async function listContactMessages() {
  const result = await pool.query('SELECT * FROM contact_messages ORDER BY read ASC, created_at DESC');
  return result.rows;
}

async function markContactMessageRead(id, read) {
  const result = await pool.query('UPDATE contact_messages SET read = $1 WHERE id = $2 RETURNING *', [Boolean(read), id]);
  return result.rows[0] || null;
}

async function deleteContactMessage(id) {
  return remove('contact_messages', id);
}

async function getSettings() {
  const result = await pool.query('SELECT key, value FROM settings ORDER BY key ASC');
  return result.rows.reduce((accumulator, row) => {
    accumulator[row.key] = row.value;
    return accumulator;
  }, {});
}

async function upsertSetting(key, value) {
  const result = await pool.query(
    `INSERT INTO settings (key, value)
     VALUES ($1, $2)
     ON CONFLICT (key)
     DO UPDATE SET value = EXCLUDED.value
     RETURNING *`,
    [key, value],
  );
  return result.rows[0];
}

async function listMedia() {
  return list('media', 'created_at DESC');
}

async function createMediaRecord(data) {
  return create('media', data, ['filename', 'original_name', 'url', 'size', 'mime_type']);
}

async function deleteMediaRecord(id) {
  return remove('media', id);
}

async function getDashboardStats() {
  const [projects, skills, messages, testimonials, latestProfile] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS count, COALESCE(SUM(view_count), 0)::int AS views FROM projects'),
    pool.query('SELECT COUNT(*)::int AS count FROM skills'),
    pool.query('SELECT COUNT(*)::int AS count FROM contact_messages'),
    pool.query('SELECT COUNT(*)::int AS count FROM testimonials WHERE visible = TRUE'),
    pool.query('SELECT MAX(updated_at) AS updated_at FROM profile'),
  ]);

  return {
    projectCount: projects.rows[0].count,
    projectViews: projects.rows[0].views,
    skillCount: skills.rows[0].count,
    messageCount: messages.rows[0].count,
    testimonialCount: testimonials.rows[0].count,
    lastUpdated: latestProfile.rows[0].updated_at,
  };
}

async function getMessageSeries() {
  const result = await pool.query(
    `SELECT to_char(created_at::date, 'YYYY-MM-DD') AS label, COUNT(*)::int AS value
     FROM contact_messages
     WHERE created_at >= NOW() - INTERVAL '30 days'
     GROUP BY 1
     ORDER BY 1 ASC`,
  );

  return result.rows;
}

async function getProjectViewsSeries() {
  const result = await pool.query(
    `SELECT title AS label, view_count::int AS value
     FROM projects
     ORDER BY view_count DESC, order_index ASC
     LIMIT 6`,
  );

  return result.rows;
}

async function getPublicPayload() {
  const [profile, projects, skills, experience, testimonials, settings] = await Promise.all([
    getProfile(),
    listProjects(),
    listSkills(),
    listExperience(),
    listTestimonials(),
    getSettings(),
  ]);

  return { profile, projects, skills, experience, testimonials, settings };
}

function resolveUploadUrl(filename, folder) {
  return `/uploads/${folder}/${filename}`;
}

function removeFileIfExists(fileUrl) {
  if (!fileUrl) {
    return;
  }

  const relativePath = fileUrl.replace(/^\//, '');
  const absolutePath = path.resolve(__dirname, '../../', relativePath);
  if (fs.existsSync(absolutePath)) {
    fs.unlinkSync(absolutePath);
  }
}

module.exports = {
  getAdminByEmail,
  getAdminById,
  getProfile,
  upsertProfile,
  updateProfilePhoto,
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  updateProjectImage,
  incrementProjectViews,
  reorderProjects,
  listSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  reorderSkills,
  listExperience,
  createExperience,
  updateExperience,
  deleteExperience,
  reorderExperience,
  listTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  createContactMessage,
  listContactMessages,
  markContactMessageRead,
  deleteContactMessage,
  getSettings,
  upsertSetting,
  listMedia,
  createMediaRecord,
  deleteMediaRecord,
  getDashboardStats,
  getMessageSeries,
  getProjectViewsSeries,
  getPublicPayload,
  resolveUploadUrl,
  removeFileIfExists,
};