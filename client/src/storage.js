export function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getToken() {
  return localStorage.getItem('token');
}

export function setSession(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('isLoggedIn', 'true');
  writeJson('currentUser', user);
  localStorage.setItem('activeUserName', user.namaLengkap || user.email);
}

export function getCurrentUser() {
  return readJson('currentUser', null);
}

export function getUserMaterialProgress(email) {
  if (!email) return {};
  return readJson(`materialProgress_${email}`, {});
}

export function writeUserMaterialProgress(email, value) {
  if (!email) return;
  writeJson(`materialProgress_${email}`, value);
}

export function getUserQuizScores(email) {
  if (!email) return {};
  return readJson(`quizScores_${email}`, {});
}

export function getUserQuizScore(email, quizId) {
  const scores = getUserQuizScores(email);
  if (scores == null || typeof scores !== 'object') return null;
  const value = scores[quizId];
  return value == null ? null : Number(value);
}

export function writeUserQuizScore(email, quizId, value) {
  if (!email) return;
  const scores = getUserQuizScores(email);
  writeJson(`quizScores_${email}`, { ...scores, [quizId]: value });
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('activeUserName');
}
