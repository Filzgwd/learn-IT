import { getToken } from './storage.js';

const API_BASE = '/api';

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Permintaan gagal');
  }

  return data;
}

export function mapUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    namaLengkap: row.nama_lengkap || row.namaLengkap,
    email: row.email,
    role: row.role,
    tglDaftar: row.tgl_daftar || row.tglDaftar
  };
}

export function mapMaterial(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    topic: row.topic,
    path: row.path || 'website',
    desc: row.desc,
    content: row.content || '',
    image: row.image || '',
    createdByAdmin: true,
    created_at: row.created_at
  };
}

export function mapQuiz(row) {
  if (!row) return null;
  const questionItems = Array.isArray(row.questionItems)
    ? row.questionItems
    : Array.isArray(row.questions)
      ? row.questions
      : [];
  return {
    id: row.id,
    name: row.name,
    path: row.path || 'website',
    materialId: row.materialId ?? row.material_id,
    questions: questionItems.length,
    duration: row.duration,
    questionItems
  };
}

export function materialPayload(material) {
  return {
    name: material.name,
    topic: material.topic || material.path || 'website',
    path: material.path || 'website',
    desc: material.desc || '',
    content: material.content || '',
    image: material.image || ''
  };
}

export function quizPayload(quiz) {
  return {
    name: quiz.name,
    path: quiz.path || 'website',
    materialId: quiz.materialId || null,
    questionItems: quiz.questionItems || [],
    duration: quiz.duration || 30
  };
}

// Auth
export async function login(email, password) {
  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  return { token: data.token, user: mapUser(data.user) };
}

export async function register(namaLengkap, email, password) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ namaLengkap, email, password })
  });
}

export async function verifyToken() {
  const data = await request('/auth/verify', { method: 'POST' });
  return mapUser(data.user);
}

export async function forgotPassword(email) {
  return request('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

export async function resetPassword(email, password) {
  return request('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

// Materials
export async function fetchMaterials() {
  const data = await request('/materials');
  return (data.materials || []).map(mapMaterial);
}

export async function fetchMaterial(id) {
  const row = await request(`/materials/${id}`);
  return mapMaterial(row);
}

export async function createMaterial(material) {
  const data = await request('/materials', {
    method: 'POST',
    body: JSON.stringify(materialPayload(material))
  });
  return mapMaterial(data.material);
}

export async function updateMaterial(id, material) {
  const data = await request(`/materials/${id}`, {
    method: 'PUT',
    body: JSON.stringify(materialPayload(material))
  });
  return mapMaterial(data.material);
}

export async function deleteMaterial(id) {
  return request(`/materials/${id}`, { method: 'DELETE' });
}

// Users
export async function fetchUsers() {
  const data = await request('/users');
  return (data.users || []).map(mapUser);
}

export async function deleteUser(id) {
  return request(`/users/${id}`, { method: 'DELETE' });
}

// Quizzes
export async function fetchQuizzes() {
  const data = await request('/quizzes');
  return (data.quizzes || []).map(mapQuiz);
}

export async function fetchQuiz(id) {
  const row = await request(`/quizzes/${id}`);
  return mapQuiz(row);
}

export async function createQuiz(quiz) {
  const data = await request('/quizzes', {
    method: 'POST',
    body: JSON.stringify(quizPayload(quiz))
  });
  return mapQuiz(data.quiz);
}

export async function updateQuiz(id, quiz) {
  const data = await request(`/quizzes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(quizPayload(quiz))
  });
  return mapQuiz(data.quiz);
}

export async function deleteQuiz(id) {
  return request(`/quizzes/${id}`, { method: 'DELETE' });
}

// Scores
export async function fetchMyScores() {
  const data = await request('/scores/me');
  return data.scores || [];
}

export async function submitScore(quizId, score, totalQuestions, answeredQuestions) {
  const data = await request('/scores', {
    method: 'POST',
    body: JSON.stringify({ quizId, score, totalQuestions, answeredQuestions })
  });
  return data.score;
}

// Progress
export async function fetchMyProgress() {
  const data = await request('/progress/me');
  return data.progress || {};
}

export async function saveProgress(materialId, progress) {
  return request(`/progress/${materialId}`, {
    method: 'PUT',
    body: JSON.stringify({ progress })
  });
}

// Forum
export async function fetchDiscussions() {
  const data = await request('/forum');
  return data.discussions || [];
}

export async function createDiscussion(text) {
  const data = await request('/forum', {
    method: 'POST',
    body: JSON.stringify({ text })
  });
  return data.discussion;
}

export async function replyDiscussion(postId, text) {
  const data = await request(`/forum/${postId}/replies`, {
    method: 'POST',
    body: JSON.stringify({ text })
  });
  return data.discussion;
}
